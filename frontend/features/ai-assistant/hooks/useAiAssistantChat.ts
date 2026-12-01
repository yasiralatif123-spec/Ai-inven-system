"use client";

import { useCallback, useState } from "react";
import { sendAssistantMessage } from "../services/ai-assistant.service";
import type { AiAssistantMessage } from "../types";

function createMessage(role: AiAssistantMessage["role"], content: string): AiAssistantMessage {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return { id, role, content, createdAt: new Date().toISOString() };
}

const INITIAL_MESSAGES: AiAssistantMessage[] = [
  createMessage(
    "assistant",
    "Hi! I can help with sales summaries and business questions. Try: “What were total sales this month?”"
  ),
];

export function useAiAssistantChat() {
  const [messages, setMessages] = useState<AiAssistantMessage[]>(INITIAL_MESSAGES);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || sending) return;

    const userMessage = createMessage("user", trimmed);
    const history = messages.slice(-12).map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMessage]);
    setSending(true);
    setError(null);

    try {
      const response = await sendAssistantMessage({ message: trimmed, history });
      const reply = response.reply?.trim() || "I could not generate a response.";
      setMessages((prev) => [...prev, createMessage("assistant", reply)]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send message";
      setError(message);
      setMessages((prev) => [
        ...prev,
        createMessage("assistant", `Sorry, I couldn't complete that request. ${message}`),
      ]);
    } finally {
      setSending(false);
    }
  }, [messages, sending]);

  const clearError = useCallback(() => setError(null), []);

  return { messages, sending, error, sendMessage, clearError };
}
