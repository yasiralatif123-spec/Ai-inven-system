import { apiFetch } from "../../../app/lib/api";
import type {
  AiAssistantChatRequest,
  AiAssistantChatResponse,
  AiAssistantCustomerFormUi,
  AiAssistantProductFormUi,
  AiAssistantPurchaseFormUi,
  AiAssistantSupplierFormUi,
  AiAssistantToolUsed,
  AiAssistantUi,
} from "../types";

async function readJson(response: Response) {
  return response.json().catch(() => ({}));
}

function assertOk(response: Response, data: { message?: string }, fallback: string) {
  if (!response.ok) {
    throw new Error(data?.message || fallback);
  }
}

function sanitizeToolsUsed(value: unknown): AiAssistantToolUsed[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((tool) => tool && typeof tool === "object" && typeof (tool as { name?: unknown }).name === "string")
    .map((tool) => {
      const t = tool as { name: string; ok?: unknown; statusCode?: unknown };
      return {
        name: String(t.name),
        ok: t.ok === true,
        ...(typeof t.statusCode === "number" ? { statusCode: t.statusCode } : {}),
      };
    });
}

function asObject(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  return value as Record<string, unknown>;
}

function sanitizeProductUi(ui: Record<string, unknown>): AiAssistantProductFormUi | undefined {
  if (typeof ui.formId !== "string" || !ui.formId.trim()) return undefined;
  const brandOptionsRaw = Array.isArray(ui.brandOptions) ? ui.brandOptions : [];
  const brandOptions = brandOptionsRaw
    .filter((o) => o && typeof o === "object")
    .map((o) => {
      const obj = o as Record<string, unknown>;
      return { id: typeof obj.id === "string" ? obj.id : "", name: typeof obj.name === "string" ? obj.name : "" };
    })
    .filter((o) => o.id && o.name)
    .slice(0, 100);
  const initialValues = asObject(ui.initialValues) as AiAssistantProductFormUi["initialValues"] | undefined;
  return {
    type: "product_form",
    formId: ui.formId,
    brandOptions,
    ...(initialValues ? { initialValues } : {}),
  };
}

function sanitizeSupplierUi(ui: Record<string, unknown>): AiAssistantSupplierFormUi | undefined {
  if (typeof ui.formId !== "string" || !ui.formId.trim()) return undefined;
  const productOptionsRaw = Array.isArray(ui.productOptions) ? ui.productOptions : [];
  const productOptions = productOptionsRaw
    .filter((o) => o && typeof o === "object")
    .map((o) => {
      const obj = o as Record<string, unknown>;
      return {
        id: typeof obj.id === "string" ? obj.id : "",
        name: typeof obj.name === "string" ? obj.name : "",
        ...(typeof obj.sku === "string" && obj.sku ? { sku: obj.sku } : {}),
        ...(typeof obj.brand === "string" && obj.brand ? { brand: obj.brand } : {}),
      };
    })
    .filter((o) => o.id && o.name)
    .slice(0, 200);
  const initialValues = asObject(ui.initialValues) as AiAssistantSupplierFormUi["initialValues"] | undefined;
  return {
    type: "supplier_form",
    formId: ui.formId,
    productOptions,
    ...(initialValues ? { initialValues } : {}),
  };
}

function sanitizeCustomerUi(ui: Record<string, unknown>): AiAssistantCustomerFormUi | undefined {
  if (typeof ui.formId !== "string" || !ui.formId.trim()) return undefined;
  const initialValues = asObject(ui.initialValues) as AiAssistantCustomerFormUi["initialValues"] | undefined;
  return {
    type: "customer_form",
    formId: ui.formId,
    ...(initialValues ? { initialValues } : {}),
  };
}

function sanitizePurchaseUi(ui: Record<string, unknown>): AiAssistantPurchaseFormUi | undefined {
  if (typeof ui.formId !== "string" || !ui.formId.trim()) return undefined;
  const raw = asObject(ui.initialValues);
  const initialValues = raw
    ? (raw as AiAssistantPurchaseFormUi["initialValues"])
    : undefined;
  const mode = ui.mode === "create" || ui.mode === "edit" ? ui.mode : undefined;
  return {
    type: "purchase_form",
    formId: ui.formId,
    ...(mode ? { mode } : {}),
    ...(initialValues ? { initialValues } : {}),
  };
}

function sanitizeUi(value: unknown): AiAssistantUi | undefined {
  const ui = asObject(value);
  if (!ui) return undefined;
  if (ui.type === "product_form") return sanitizeProductUi(ui);
  if (ui.type === "supplier_form") return sanitizeSupplierUi(ui);
  if (ui.type === "customer_form") return sanitizeCustomerUi(ui);
  if (ui.type === "purchase_form") return sanitizePurchaseUi(ui);
  return undefined;
}

export async function sendAssistantMessage(
  payload: AiAssistantChatRequest
): Promise<AiAssistantChatResponse> {
  const body: AiAssistantChatRequest = {
    message: payload.message,
    history: payload.history,
    ...(payload.submission ? { submission: payload.submission } : {}),
  };

  const response = await apiFetch("/api/ai-assistant/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await readJson(response)) as AiAssistantChatResponse & { message?: string };
  assertOk(response, data, "Failed to get AI assistant response");

  const ui = sanitizeUi((data as { ui?: unknown }).ui);
  return {
    reply: typeof data.reply === "string" ? data.reply : "",
    toolsUsed: sanitizeToolsUsed(data.toolsUsed),
    ...(ui ? { ui } : {}),
  };
}
