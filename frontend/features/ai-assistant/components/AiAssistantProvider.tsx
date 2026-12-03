"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { sendAssistantMessage } from "../services/ai-assistant.service";
import type { AiAssistantMessage } from "../types";

type AiAssistantChatContextValue = {
  messages: AiAssistantMessage[];
  sending: boolean;
  error: string | null;
  sendMessage: (content: string) => Promise<void>;
  clearError: () => void;
};

function createMessage(role: AiAssistantMessage["role"], content: string): AiAssistantMessage {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return { id, role, content, createdAt: new Date().toISOString() };
}

function createInitialMessages(): AiAssistantMessage[] {
  return [
    {
      id: "assistant-initial-greeting",
      role: "assistant",
      content:
        "Hi! I can help with sales summaries and business questions. Try: “What were total sales this month?”",
      createdAt: "1970-01-01T00:00:00.000Z",
    },
  ];
}

const AiAssistantChatContext = createContext<AiAssistantChatContextValue | undefined>(undefined);

export function AiAssistantProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [messages, setMessages] = useState<AiAssistantMessage[]>(() => createInitialMessages());
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesRef = useRef<AiAssistantMessage[]>(messages);
  const sendingRef = useRef(false);
  const requestIdRef = useRef(0);
  const activeUserIdRef = useRef<string | null>(userId);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (activeUserIdRef.current === userId) return;
    activeUserIdRef.current = userId;
    requestIdRef.current += 1;
    sendingRef.current = false;
    setMessages(createInitialMessages());
    setSending(false);
    setError(null);
  }, [userId]);

  const sendMessage = useCallback(async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || sendingRef.current) return;

    const requestId = ++requestIdRef.current;
    const requestUserId = activeUserIdRef.current;

    const userMessage = createMessage("user", trimmed);
    const history = messagesRef.current.slice(-12).map((m) => ({ role: m.role, content: m.content }));

    sendingRef.current = true;
    setMessages((prev) => [...prev, userMessage]);
    setSending(true);
    setError(null);

    try {
      const response = await sendAssistantMessage({ message: trimmed, history });
      if (requestId !== requestIdRef.current || requestUserId !== activeUserIdRef.current) return;
      const reply = response.reply?.trim() || "I could not generate a response.";
      setMessages((prev) => [...prev, createMessage("assistant", reply)]);
    } catch (err) {
      if (requestId !== requestIdRef.current || requestUserId !== activeUserIdRef.current) return;
      const message = err instanceof Error ? err.message : "Failed to send message";
      setError(message);
      setMessages((prev) => [
        ...prev,
        createMessage("assistant", `Sorry, I couldn't complete that request. ${message}`),
      ]);
    } finally {
      if (requestId === requestIdRef.current && requestUserId === activeUserIdRef.current) {
        sendingRef.current = false;
        setSending(false);
      }
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<AiAssistantChatContextValue>(
    () => ({ messages, sending, error, sendMessage, clearError }),
    [messages, sending, error, sendMessage, clearError]
  );

  return <AiAssistantChatContext.Provider value={value}>{children}</AiAssistantChatContext.Provider>;
}

export function useAiAssistantChatContext() {
  const context = useContext(AiAssistantChatContext);
  if (!context) {
    throw new Error("useAiAssistantChatContext must be used within AiAssistantProvider");
  }
  return context;
}
