const { randomUUID } = require("crypto");

const DEFAULT_TIMEOUT_MS = 15000;
const MAX_TIMEOUT_MS = 30000;
const MAX_REPLY_LENGTH = 20000;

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

function buildPayload({ message, history, auth, user }) {
  return {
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

  return { reply, toolsUsed };
}

async function sendChatToWebhook({ message, history, auth, user }) {
  const webhookUrl = resolveWebhookUrl();
  const payload = buildPayload({ message, history, auth, user });
  const timeoutMs = getTimeoutMs();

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
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      throw new AiAssistantServiceError(
        "AI assistant is temporarily unavailable. Please try again later.",
        502
      );
    }
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  if (!response.ok) {
    throw new AiAssistantServiceError(
      "AI assistant is temporarily unavailable. Please try again later.",
      502
    );
  }

  const data = await readJsonResponse(response);
  return normalizeAssistantResponse(data);
}

module.exports = {
  sendChatToWebhook,
  resolveWebhookUrl,
  buildPayload,
  normalizeAssistantResponse,
  AiAssistantServiceError,
  getTimeoutMs,
};
