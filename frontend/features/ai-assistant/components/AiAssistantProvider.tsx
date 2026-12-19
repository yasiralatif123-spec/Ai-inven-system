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
import type {
  AiAssistantFormSubmission,
  AiAssistantMessage,
  AiAssistantUi,
  CustomerFormSubmissionValues,
  ProductFormSubmissionValues,
  PurchaseFormSubmissionValues,
  SupplierFormSubmissionValues,
} from "../types";
import { buildSubmissionMessage } from "../utils/product-form";
import { buildSupplierSubmissionMessage } from "../utils/supplier-form";
import { buildCustomerSubmissionMessage } from "../utils/customer-form";
import { buildPurchaseSubmissionMessage } from "../utils/purchase-form";

type AiAssistantChatContextValue = {
  messages: AiAssistantMessage[];
  sending: boolean;
  error: string | null;
  submittingFormId: string | null;
  sessionKey: string;
  sendMessage: (content: string) => Promise<void>;
  submitProductForm: (formId: string, values: ProductFormSubmissionValues) => Promise<void>;
  submitSupplierForm: (formId: string, values: SupplierFormSubmissionValues, productNames: string[]) => Promise<boolean>;
  submitCustomerForm: (formId: string, values: CustomerFormSubmissionValues) => Promise<boolean>;
  submitPurchaseForm: (formId: string, values: PurchaseFormSubmissionValues, supplierName: string) => Promise<void>;
  clearError: () => void;
};

function createMessage(
  role: AiAssistantMessage["role"],
  content: string,
  ui?: AiAssistantUi
): AiAssistantMessage {
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return { id, role, content, createdAt: new Date().toISOString(), ...(ui ? { ui } : {}) };
}

function createInitialMessages(): AiAssistantMessage[] {
  return [
    {
      id: "assistant-initial-greeting",
      role: "assistant",
      content:
        "Hi! I can help with sales summaries and business questions. Try: \"What were total sales this month?\"",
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
  const [, setFormDrafts] = useState<Record<string, unknown>>({});
  const [submittingFormId, setSubmittingFormId] = useState<string | null>(null);

  const messagesRef = useRef<AiAssistantMessage[]>(messages);
  const sendingRef = useRef(false);
  const requestIdRef = useRef(0);
  const activeUserIdRef = useRef<string | null>(userId);
  const submittingFormIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (activeUserIdRef.current === userId) return;
    activeUserIdRef.current = userId;
    requestIdRef.current += 1;
    sendingRef.current = false;
    submittingFormIdsRef.current.clear();
    setMessages(createInitialMessages());
    setSending(false);
    setError(null);
    setFormDrafts({});
    setSubmittingFormId(null);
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
      setMessages((prev) => [...prev, createMessage("assistant", reply, response.ui)]);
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

  const submitForm = useCallback(
    async (
      formId: string,
      submission: AiAssistantFormSubmission,
      message: string,
      draftValues: unknown
    ): Promise<boolean> => {
      if (!formId || sendingRef.current || submittingFormIdsRef.current.has(formId)) return false;

      const requestId = ++requestIdRef.current;
      const requestUserId = activeUserIdRef.current;

      const userMessage = createMessage("user", message);
      const history = messagesRef.current.slice(-12).map((m) => ({ role: m.role, content: m.content }));

      sendingRef.current = true;
      submittingFormIdsRef.current.add(formId);
      setSubmittingFormId(formId);
      setFormDrafts((prev) => ({ ...prev, [formId]: draftValues }));
      setMessages((prev) => [...prev, userMessage]);
      setSending(true);
      setError(null);

      try {
        const response = await sendAssistantMessage({ message, history, submission });
        if (requestId !== requestIdRef.current || requestUserId !== activeUserIdRef.current) return false;
        const reply = response.reply?.trim() || "I could not generate a response.";
        setMessages((prev) => [...prev, createMessage("assistant", reply, response.ui)]);
        return true;
      } catch (err) {
        if (requestId !== requestIdRef.current || requestUserId !== activeUserIdRef.current) return false;
        const messageText = err instanceof Error ? err.message : "Failed to submit form";
        setError(messageText);
        setFormDrafts((prev) => {
          const next = { ...prev };
          delete next[formId];
          return next;
        });
        submittingFormIdsRef.current.delete(formId);
        setMessages((prev) => [
          ...prev,
          createMessage("assistant", `Sorry, I couldn't complete that request. ${messageText}`),
        ]);
        return false;
      } finally {
        if (requestId === requestIdRef.current && requestUserId === activeUserIdRef.current) {
          sendingRef.current = false;
          setSending(false);
          setSubmittingFormId((current) => (current === formId ? null : current));
        }
      }
    },
    []
  );

  const submitProductForm = useCallback(
    async (formId: string, values: ProductFormSubmissionValues) => {
      const submission: AiAssistantFormSubmission = { formId, type: "product_form", values };
      await submitForm(formId, submission, buildSubmissionMessage(values), values);
    },
    [submitForm]
  );

  const submitSupplierForm = useCallback(
    async (formId: string, values: SupplierFormSubmissionValues, productNames: string[]): Promise<boolean> => {
      const submission: AiAssistantFormSubmission = { formId, type: "supplier_form", values };
      return submitForm(formId, submission, buildSupplierSubmissionMessage(formId, values, productNames), values);
    },
    [submitForm]
  );

  const submitCustomerForm = useCallback(
    async (formId: string, values: CustomerFormSubmissionValues): Promise<boolean> => {
      const submission: AiAssistantFormSubmission = { formId, type: "customer_form", values };
      return submitForm(formId, submission, buildCustomerSubmissionMessage(formId, values), values);
    },
    [submitForm]
  );

  const submitPurchaseForm = useCallback(
    async (formId: string, values: PurchaseFormSubmissionValues, supplierName: string) => {
      const submission: AiAssistantFormSubmission = { formId, type: "purchase_form", values };
      await submitForm(formId, submission, buildPurchaseSubmissionMessage(values, supplierName, formId), values);
    },
    [submitForm]
  );

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<AiAssistantChatContextValue>(
    () => ({
      messages,
      sending,
      error,
      submittingFormId,
      sessionKey: userId ?? "anon",
      sendMessage,
      submitProductForm,
      submitSupplierForm,
      submitCustomerForm,
      submitPurchaseForm,
      clearError,
    }),
    [
      messages,
      sending,
      error,
      submittingFormId,
      userId,
      sendMessage,
      submitProductForm,
      submitSupplierForm,
      submitCustomerForm,
      submitPurchaseForm,
      clearError,
    ]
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
