import { apiFetch } from "../../../app/lib/api";
import type {
  AiAssistantChatRequest,
  AiAssistantChatResponse,
  AiAssistantProductFormUi,
  AiAssistantToolUsed,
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

function sanitizeUi(value: unknown): AiAssistantProductFormUi | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const ui = value as Record<string, unknown>;
  if (ui.type !== "product_form") return undefined;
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
  const initialValues =
    ui.initialValues && typeof ui.initialValues === "object" && !Array.isArray(ui.initialValues)
      ? (ui.initialValues as AiAssistantProductFormUi["initialValues"])
      : undefined;
  return {
    type: "product_form",
    formId: ui.formId,
    brandOptions,
    ...(initialValues ? { initialValues } : {}),
  };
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
