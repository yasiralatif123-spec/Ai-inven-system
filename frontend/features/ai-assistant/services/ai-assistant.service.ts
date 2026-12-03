import { apiFetch } from "../../../app/lib/api";
import type { AiAssistantChatRequest, AiAssistantChatResponse } from "../types";

async function readJson(response: Response) {
  return response.json().catch(() => ({}));
}

function assertOk(response: Response, data: { message?: string }, fallback: string) {
  if (!response.ok) {
    throw new Error(data?.message || fallback);
  }
}

export async function sendAssistantMessage(
  payload: AiAssistantChatRequest
): Promise<AiAssistantChatResponse> {
  const response = await apiFetch("/api/ai-assistant/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await readJson(response)) as AiAssistantChatResponse & { message?: string };
  assertOk(response, data, "Failed to get AI assistant response");
  return {
    reply: typeof data.reply === "string" ? data.reply : "",
    toolsUsed: Array.isArray(data.toolsUsed) ? data.toolsUsed : [],
  };
}
