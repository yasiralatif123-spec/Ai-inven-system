export type AiAssistantRole = "user" | "assistant";

export type AiAssistantMessage = {
  id: string;
  role: AiAssistantRole;
  content: string;
  createdAt: string;
};

export type AiAssistantChatRequest = {
  message: string;
  history: Array<Pick<AiAssistantMessage, "role" | "content">>;
};

export type AiAssistantChatResponse = {
  reply: string;
  toolsUsed?: Array<{ name: string; ok: boolean; statusCode?: number }>;
};
