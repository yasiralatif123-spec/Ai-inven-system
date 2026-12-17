const { randomUUID } = require("crypto");

const DEFAULT_TIMEOUT_MS = 60000;
const MAX_TIMEOUT_MS = 120000;
const MAX_REPLY_LENGTH = 20000;
const MAX_BRAND_OPTIONS = 100;
const MAX_PRODUCT_OPTIONS = 200;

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

function sanitizeString(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : undefined;
}

function sanitizeNonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : undefined;
}

function sanitizeObjectId(value) {
  return typeof value === "string" && /^[a-fA-F0-9]{24}$/.test(value.trim()) ? value.trim() : undefined;
}

function sanitizeProductSubmission(submission) {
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

function sanitizeSupplierSubmission(submission) {
  if (typeof submission.formId !== "string" || !submission.formId.trim()) return undefined;
  const values = submission.values;
  if (!values || typeof values !== "object" || Array.isArray(values)) return undefined;
  const allowed = new Set([
    "name", "contactPerson", "phone", "email", "address", "productIds", "paymentTerms",
    "openingBalance", "hub", "ntn", "graceDays", "notes",
  ]);
  const safeValues = {};
  for (const [key, val] of Object.entries(values)) {
    if (!allowed.has(key)) continue;
    if (key === "productIds") {
      if (!Array.isArray(val)) continue;
      const ids = val.map(sanitizeObjectId).filter(Boolean).slice(0, 200);
      if (ids.length > 0) safeValues.productIds = ids;
      continue;
    }
    if (key === "openingBalance") {
      const n = sanitizeNonNegativeNumber(val);
      if (n !== undefined) safeValues.openingBalance = n;
      continue;
    }
    if (key === "graceDays") {
      if (val === 0 || val === 5 || val === 10 || val === 15) safeValues.graceDays = val;
      continue;
    }
    if (typeof val === "string") {
      const s = sanitizeString(val, key === "notes" ? 500 : 300);
      if (s) safeValues[key] = s;
    }
  }
  if (Object.keys(safeValues).length === 0) return undefined;
  return {
    formId: submission.formId.slice(0, 100),
    type: "supplier_form",
    values: safeValues,
  };
}

function sanitizeCustomerSubmission(submission) {
  if (typeof submission.formId !== "string" || !submission.formId.trim()) return undefined;
  const values = submission.values;
  if (!values || typeof values !== "object" || Array.isArray(values)) return undefined;
  const allowed = new Set([
    "name", "businessName", "phone", "address", "city", "customerType", "paymentTerms",
    "email", "openingBalance", "creditLimit",
  ]);
  const safeValues = {};
  for (const [key, val] of Object.entries(values)) {
    if (!allowed.has(key)) continue;
    if (key === "openingBalance" || key === "creditLimit") {
      const n = sanitizeNonNegativeNumber(val);
      if (n !== undefined) safeValues[key] = n;
      continue;
    }
    if (typeof val === "string") {
      const s = sanitizeString(val, key === "address" ? 300 : 200);
      if (s) safeValues[key] = s;
    }
  }
  if (Object.keys(safeValues).length === 0) return undefined;
  return {
    formId: submission.formId.slice(0, 100),
    type: "customer_form",
    values: safeValues,
  };
}

function sanitizePurchaseSubmissionItem(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return undefined;
  const productId = sanitizeString(item.productId, 100);
  const name = sanitizeString(item.name, 200);
  const sku = typeof item.sku === "string" ? item.sku.trim().slice(0, 120) : undefined;
  const quantity = typeof item.quantity === "number" && Number.isFinite(item.quantity) && item.quantity > 0
    ? Math.trunc(item.quantity)
    : undefined;
  const unit = item.unit === "Piece" || item.unit === "Box" || item.unit === "Carton" ? item.unit : undefined;
  const unitPrice = sanitizeNonNegativeNumber(item.unitPrice);
  const discount = sanitizeNonNegativeNumber(item.discount);
  const priceBasis = item.priceBasis === "catalog" || item.priceBasis === "manual" ? item.priceBasis : undefined;

  if (!productId || !name || sku === undefined || !quantity || !unit || unitPrice === undefined || discount === undefined || !priceBasis) {
    return undefined;
  }

  return { productId, name, sku, quantity, unit, unitPrice, discount, priceBasis };
}

function sanitizePurchaseSubmission(submission) {
  if (typeof submission.formId !== "string" || !submission.formId.trim()) return undefined;
  const values = submission.values;
  if (!values || typeof values !== "object" || Array.isArray(values)) return undefined;

  const supplierId = sanitizeString(values.supplierId, 100);
  const purchaseDate = sanitizeString(values.purchaseDate, 10);
  const expectedDelivery = sanitizeString(values.expectedDelivery, 10);
  const invoiceNumber = typeof values.invoiceNumber === "string" ? values.invoiceNumber.trim().slice(0, 100) : "";
  const status = values.status === "Draft" || values.status === "Ordered" || values.status === "Received"
    ? values.status
    : undefined;
  const freight = sanitizeNonNegativeNumber(values.freight);
  const notes = typeof values.notes === "string" ? values.notes.trim().slice(0, 2000) : "";
  const paymentAmount = sanitizeNonNegativeNumber(values.paymentAmount);
  const paymentMethod = ["Cash", "Bank Transfer", "Cheque", "Online Transfer"].includes(values.paymentMethod)
    ? values.paymentMethod
    : undefined;
  const items = Array.isArray(values.items)
    ? values.items.map(sanitizePurchaseSubmissionItem).filter(Boolean).slice(0, 20)
    : [];

  if (!supplierId || !purchaseDate || !expectedDelivery || !status || freight === undefined || paymentAmount === undefined || !paymentMethod || items.length === 0) {
    return undefined;
  }

  return {
    formId: submission.formId.slice(0, 100),
    type: "purchase_form",
    values: {
      supplierId,
      purchaseDate,
      expectedDelivery,
      invoiceNumber,
      status,
      freight,
      notes,
      paymentAmount,
      paymentMethod,
      items,
    },
  };
}

function sanitizeSubmission(submission) {
  if (!submission || typeof submission !== "object" || Array.isArray(submission)) return undefined;
  if (submission.type === "product_form") return sanitizeProductSubmission(submission);
  if (submission.type === "supplier_form") return sanitizeSupplierSubmission(submission);
  if (submission.type === "customer_form") return sanitizeCustomerSubmission(submission);
  if (submission.type === "purchase_form") return sanitizePurchaseSubmission(submission);
  return undefined;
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

function sanitizeProductUi(ui) {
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

function sanitizeSupplierUi(ui) {
  if (typeof ui.formId !== "string") return undefined;
  const formId = ui.formId.trim().slice(0, 100);
  if (!formId) return undefined;

  const productOptionsRaw = Array.isArray(ui.productOptions) ? ui.productOptions.slice(0, MAX_PRODUCT_OPTIONS) : [];
  const productOptions = [];
  for (const option of productOptionsRaw) {
    if (!option || typeof option !== "object" || Array.isArray(option)) continue;
    const id = typeof option.id === "string" ? option.id.trim().slice(0, 40) : "";
    const name = typeof option.name === "string" ? option.name.trim().slice(0, 200) : "";
    if (!id || !name) continue;
    const item = { id, name };
    if (typeof option.sku === "string" && option.sku.trim()) item.sku = option.sku.trim().slice(0, 120);
    if (typeof option.brand === "string" && option.brand.trim()) item.brand = option.brand.trim().slice(0, 120);
    productOptions.push(item);
  }

  const initialValues = {};
  if (ui.initialValues && typeof ui.initialValues === "object" && !Array.isArray(ui.initialValues)) {
    const allowed = new Set([
      "name", "contactPerson", "phone", "email", "address", "productNames", "paymentTerms",
      "openingBalance", "hub", "ntn", "graceDays", "notes",
    ]);
    for (const [key, val] of Object.entries(ui.initialValues)) {
      if (!allowed.has(key)) continue;
      if (key === "productNames") {
        if (!Array.isArray(val)) continue;
        const names = val.filter((n) => typeof n === "string").map((n) => n.trim().slice(0, 200)).filter(Boolean).slice(0, 200);
        if (names.length > 0) initialValues.productNames = names;
        continue;
      }
      if (key === "openingBalance") {
        if (typeof val === "number" && Number.isFinite(val) && val >= 0) initialValues.openingBalance = val;
        else if (typeof val === "string") initialValues.openingBalance = val.slice(0, 50);
        continue;
      }
      if (key === "graceDays") {
        if (val === 0 || val === 5 || val === 10 || val === 15) initialValues.graceDays = val;
        else if (val === "0" || val === "5" || val === "10" || val === "15") initialValues.graceDays = val;
        continue;
      }
      if (typeof val === "string") initialValues[key] = val.slice(0, key === "notes" ? 500 : 300);
    }
  }

  const result = { type: "supplier_form", formId, productOptions };
  if (Object.keys(initialValues).length > 0) result.initialValues = initialValues;
  return result;
}

function sanitizeCustomerUi(ui) {
  if (typeof ui.formId !== "string") return undefined;
  const formId = ui.formId.trim().slice(0, 100);
  if (!formId) return undefined;

  const initialValues = {};
  if (ui.initialValues && typeof ui.initialValues === "object" && !Array.isArray(ui.initialValues)) {
    const allowed = new Set([
      "name", "businessName", "phone", "address", "city", "customerType", "paymentTerms",
      "email", "openingBalance", "creditLimit",
    ]);
    for (const [key, val] of Object.entries(ui.initialValues)) {
      if (!allowed.has(key)) continue;
      if (key === "openingBalance" || key === "creditLimit") {
        if (typeof val === "number" && Number.isFinite(val) && val >= 0) initialValues[key] = val;
        else if (typeof val === "string") initialValues[key] = val.slice(0, 50);
        continue;
      }
      if (typeof val === "string") initialValues[key] = val.slice(0, key === "address" ? 300 : 200);
    }
  }

  const result = { type: "customer_form", formId };
  if (Object.keys(initialValues).length > 0) result.initialValues = initialValues;
  return result;
}

function sanitizePurchaseUi(ui) {
  if (typeof ui.formId !== "string") return undefined;
  const formId = ui.formId.trim().slice(0, 100);
  if (!formId) return undefined;

  const initialValues = {};
  if (ui.initialValues && typeof ui.initialValues === "object" && !Array.isArray(ui.initialValues)) {
    const allowed = new Set([
      "supplierId", "supplierName", "purchaseDate", "expectedDelivery", "invoiceNumber",
      "status", "freight", "notes", "paymentAmount", "paymentMethod",
      "purchaseCode", "stockLocked", "prefillProductId", "prefillQuantity", "items",
    ]);
    for (const [key, val] of Object.entries(ui.initialValues)) {
      if (!allowed.has(key)) continue;
      if (key === "items") {
        if (!Array.isArray(val)) continue;
        const items = [];
        for (const raw of val.slice(0, 20)) {
          if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
          const item = {};
          if (typeof raw.productId === "string") item.productId = raw.productId.trim().slice(0, 100);
          if (typeof raw.name === "string") item.name = raw.name.trim().slice(0, 200);
          if (typeof raw.sku === "string") item.sku = raw.sku.trim().slice(0, 120);
          if (typeof raw.quantity === "number" && Number.isFinite(raw.quantity)) item.quantity = raw.quantity;
          else if (typeof raw.quantity === "string") item.quantity = raw.quantity.trim().slice(0, 50);
          if (raw.unit === "Piece" || raw.unit === "Box" || raw.unit === "Carton") item.unit = raw.unit;
          if (typeof raw.unitPrice === "number" && Number.isFinite(raw.unitPrice)) item.unitPrice = raw.unitPrice;
          else if (typeof raw.unitPrice === "string") item.unitPrice = raw.unitPrice.trim().slice(0, 50);
          if (typeof raw.discount === "number" && Number.isFinite(raw.discount)) item.discount = raw.discount;
          else if (typeof raw.discount === "string") item.discount = raw.discount.trim().slice(0, 50);
          if (typeof raw.availableStock === "number" && Number.isFinite(raw.availableStock)) item.availableStock = raw.availableStock;
          if (typeof raw.receivedQuantity === "number" && Number.isFinite(raw.receivedQuantity)) item.receivedQuantity = raw.receivedQuantity;
          if (typeof raw.lowStock === "boolean") item.lowStock = raw.lowStock;
          if (Object.keys(item).length > 0) items.push(item);
        }
        if (items.length > 0) initialValues.items = items;
        continue;
      }
      if (key === "stockLocked") {
        if (typeof val === "boolean") initialValues.stockLocked = val;
        continue;
      }
      if (typeof val === "number" && Number.isFinite(val)) {
        if (key === "freight" || key === "paymentAmount" || key === "prefillQuantity") initialValues[key] = val;
        continue;
      }
      if (typeof val === "string") {
        const max = key === "notes" ? 2000 : key === "address" ? 300 : 200;
        initialValues[key] = val.slice(0, max);
      }
    }
  }

  const result = { type: "purchase_form", formId };
  if (ui.mode === "create" || ui.mode === "edit") result.mode = ui.mode;
  if (Object.keys(initialValues).length > 0) result.initialValues = initialValues;
  return result;
}

function sanitizeUi(ui) {
  if (!ui || typeof ui !== "object" || Array.isArray(ui)) return undefined;
  if (ui.type === "product_form") return sanitizeProductUi(ui);
  if (ui.type === "supplier_form") return sanitizeSupplierUi(ui);
  if (ui.type === "customer_form") return sanitizeCustomerUi(ui);
  if (ui.type === "purchase_form") return sanitizePurchaseUi(ui);
  return undefined;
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
