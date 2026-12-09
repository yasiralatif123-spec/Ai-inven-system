const { randomUUID } = require("crypto");

const DEFAULT_TIMEOUT_MS = 60000;
const MAX_TIMEOUT_MS = 120000;
const MAX_REPLY_LENGTH = 20000;
const MAX_BRAND_OPTIONS = 100;

class AiAssistantServiceError extends Error {
  constructor(message, statusCode = 502) {
    super(message);
    this.name = "AiAssistantServiceError";
    this.statusCode = statusCode;
  }
}

function getTimeoutMs() {
  const raw = process.env.AI_ASSISTANT_TIMEOUT_MS;
  if (raw === undefined || raw === null || raw === "") return DEFAULT_TIMEOUT_MS;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return DEFAULT_TIMEOUT_MS;
  return Math.min(Math.floor(parsed), MAX_TIMEOUT_MS);
}

function isLocalDevelopmentHost(hostname) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function isLocalDevelopmentEnv() {
  const env = String(process.env.NODE_ENV || "").trim().toLowerCase();
  return env === "development" || env === "test";
}

function resolveWebhookUrl() {
  const raw = process.env.TEST_WEBHOOK;
  const value = typeof raw === "string" ? raw.trim() : "";

  if (!value || /replace_with|your_|placeholder/i.test(value)) {
    throw new AiAssistantServiceError("AI assistant is not configured.", 503);
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new AiAssistantServiceError("AI assistant is not configured.", 503);
  }

  const isHttps = parsed.protocol === "https:";
  const isLocalHttp =
    parsed.protocol === "http:" &&
    isLocalDevelopmentHost(parsed.hostname) &&
    isLocalDevelopmentEnv();

  if (!isHttps && !isLocalHttp) {
    throw new AiAssistantServiceError("AI assistant is not configured.", 503);
  }

  return parsed.toString();
}

function normalizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .filter(
      (item) =>
        item &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string"
    )
    .slice(-12)
    .map((item) => ({ role: item.role, content: item.content.trim().slice(0, 4000) }))
    .filter((item) => item.content.length > 0);
}

function sanitizeSubmission(submission) {
  if (!submission || typeof submission !== "object" || Array.isArray(submission)) return undefined;
  if (submission.type !== "product_form") return undefined;
  if (typeof submission.formId !== "string" || !submission.formId.trim()) return undefined;
  const values = submission.values;
  if (!values || typeof values !== "object" || Array.isArray(values)) return undefined;

  const allowedKeys = new Set([
    "title", "sku", "barcode", "category", "brand", "brandId", "priceUnit",
    "purchasePrice", "wholesalePrice", "retailPrice", "uom", "reorderThreshold",
    "warehouse", "rackBay", "expiryDate", "description", "openingStock", "catalogStatus",
  ]);
  const safeValues = {};
  for (const [key, val] of Object.entries(values)) {
    if (!allowedKeys.has(key)) continue;
    if (typeof val === "string") safeValues[key] = val.slice(0, 2000);
    else if (typeof val === "number" && Number.isFinite(val)) safeValues[key] = val;
  }
  if (Object.keys(safeValues).length === 0) return undefined;
  return {
    formId: submission.formId.slice(0, 100),
    type: "product_form",
    values: safeValues,
  };
}

function buildPayload({ message, history, auth, user, submission }) {
  const payload = {
    message,
    history: normalizeHistory(history),
    context: {
      userId: String(auth?.id || user?.id || ""),
      businessId: String(auth?.businessId || user?.businessId || ""),
      source: "stockflow-web",
    },
    metadata: {
      requestId: randomUUID(),
      timestamp: new Date().toISOString(),
    },
  };
  const safeSubmission = sanitizeSubmission(submission);
  if (safeSubmission) payload.submission = safeSubmission;
  return payload;
}

async function readJsonResponse(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }
}

const REPLY_FIELDS = ["reply", "output", "text", "answer", "response"];

function extractAssistantPayload(data) {
  if (Array.isArray(data)) {
    const firstValid = data.find(
      (item) =>
        item &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        REPLY_FIELDS.some((field) => typeof item[field] === "string")
    );
    return firstValid || null;
  }
  if (data && typeof data === "object") return data;
  return null;
}

function extractReply(payload) {
  for (const field of REPLY_FIELDS) {
    const value = payload[field];
    if (typeof value === "string") return value;
  }
  return null;
}

function sanitizeUi(ui) {
  if (!ui || typeof ui !== "object" || Array.isArray(ui)) return undefined;
  if (ui.type !== "product_form") return undefined;
  if (typeof ui.formId !== "string") return undefined;
  const formId = ui.formId.trim().slice(0, 100);
  if (!formId) return undefined;

  const brandOptionsRaw = Array.isArray(ui.brandOptions) ? ui.brandOptions.slice(0, MAX_BRAND_OPTIONS) : [];
  const brandOptions = [];
  for (const option of brandOptionsRaw) {
    if (!option || typeof option !== "object" || Array.isArray(option)) continue;
    const id = typeof option.id === "string" ? option.id.trim().slice(0, 40) : "";
    const name = typeof option.name === "string" ? option.name.trim().slice(0, 120) : "";
    if (!id || !name) continue;
    brandOptions.push({ id, name });
  }

  const initialValues = {};
  if (ui.initialValues && typeof ui.initialValues === "object" && !Array.isArray(ui.initialValues)) {
    const allowed = new Set([
      "title", "sku", "barcode", "category", "brand", "priceUnit",
      "purchasePrice", "wholesalePrice", "retailPrice", "uom", "reorderThreshold",
      "warehouse", "rackBay", "expiryDate", "description", "openingStock", "catalogStatus",
    ]);
    for (const [key, val] of Object.entries(ui.initialValues)) {
      if (!allowed.has(key)) continue;
      if (key === "catalogStatus") {
        if (val === "active") initialValues.catalogStatus = "active";
        continue;
      }
      if (key === "priceUnit" || key === "uom") {
        if (val === "Piece" || val === "Box" || val === "Carton") initialValues[key] = val;
        continue;
      }
      if (typeof val === "string") initialValues[key] = val.slice(0, 2000);
      else if (typeof val === "number" && Number.isFinite(val)) initialValues[key] = val;
    }
  }

  const result = { type: "product_form", formId, brandOptions };
  if (Object.keys(initialValues).length > 0) result.initialValues = initialValues;
  return result;
}

function normalizeAssistantResponse(data) {
  const payload = extractAssistantPayload(data);
  if (!payload) {
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  const rawReply = extractReply(payload);
  if (typeof rawReply !== "string") {
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  const reply = rawReply.trim();
  if (!reply) {
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  if (reply.length > MAX_REPLY_LENGTH) {
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  const toolsUsed = Array.isArray(payload.toolsUsed)
    ? payload.toolsUsed
        .filter((tool) => tool && typeof tool === "object" && typeof tool.name === "string")
        .map((tool) => ({
          name: String(tool.name),
          ok: tool.ok === true,
          ...(typeof tool.statusCode === "number" ? { statusCode: tool.statusCode } : {}),
        }))
    : [];

  const ui = sanitizeUi(payload.ui);
  return ui ? { reply, toolsUsed, ui } : { reply, toolsUsed };
}

function logWebhookEvent(level, event) {
  const logger = level === "error" ? console.error : level === "warn" ? console.warn : console.info;
  logger("[ai-assistant]", event);
}

async function sendChatToWebhook({ message, history, submission, auth, user }) {
  const webhookUrl = resolveWebhookUrl();
  const payload = buildPayload({ message, history, auth, user, submission });
  const timeoutMs = getTimeoutMs();
  const requestId = payload?.metadata?.requestId;
  const startedAt = Date.now();

  logWebhookEvent("info", {
    event: "ai_assistant.webhook.request",
    requestId,
    timeoutMs,
  });

  let response;
  try {
    response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    const durationMs = Date.now() - startedAt;
    const isTimeout = error?.name === "TimeoutError" || error?.name === "AbortError";
    logWebhookEvent(isTimeout ? "warn" : "error", {
      event: "ai_assistant.webhook.failure",
      requestId,
      durationMs,
      ok: false,
      errorType: isTimeout ? "timeout" : "network",
      errorName: typeof error?.name === "string" ? error.name : "Error",
    });
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  if (!response.ok) {
    logWebhookEvent("warn", {
      event: "ai_assistant.webhook.failure",
      requestId,
      durationMs: Date.now() - startedAt,
      ok: false,
      status: response.status,
      errorType: "upstream_status",
    });
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  let data;
  try {
    data = await readJsonResponse(response);
  } catch (error) {
    logWebhookEvent("warn", {
      event: "ai_assistant.webhook.failure",
      requestId,
      durationMs: Date.now() - startedAt,
      ok: false,
      errorType: "invalid_response",
      errorName: typeof error?.name === "string" ? error.name : "Error",
    });
    throw error;
  }

  try {
    const normalized = normalizeAssistantResponse(data);
    logWebhookEvent("info", {
      event: "ai_assistant.webhook.response",
      requestId,
      durationMs: Date.now() - startedAt,
      ok: true,
      status: response.status,
    });
    return normalized;
  } catch (error) {
    logWebhookEvent("warn", {
      event: "ai_assistant.webhook.failure",
      requestId,
      durationMs: Date.now() - startedAt,
      ok: false,
      errorType: "invalid_response",
      errorName: typeof error?.name === "string" ? error.name : "Error",
    });
    throw error;
  }
}

module.exports = {
  sendChatToWebhook,
  resolveWebhookUrl,
  buildPayload,
  normalizeAssistantResponse,
  AiAssistantServiceError,
  getTimeoutMs,
};
