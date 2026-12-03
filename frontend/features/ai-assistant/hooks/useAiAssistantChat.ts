"use client";

import { useAiAssistantChatContext } from "../components/AiAssistantProvider";

export function useAiAssistantChat() {
  return useAiAssistantChatContext();
}
