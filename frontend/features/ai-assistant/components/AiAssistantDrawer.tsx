"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useAiAssistantChat } from "../hooks/useAiAssistantChat";
import { CustomerFormCard } from "./CustomerFormCard";
import { ProductFormCard } from "./ProductFormCard";
import { PurchaseFormCard } from "./PurchaseFormCard";
import { SupplierFormCard } from "./SupplierFormCard";

type AiAssistantDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function AiAssistantDrawer({ open, onClose }: AiAssistantDrawerProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const {
    messages,
    sending,
    error,
    submittingFormId,
    sendMessage,
    submitProductForm,
    submitSupplierForm,
    submitCustomerForm,
    submitPurchaseForm,
    clearError,
  } = useAiAssistantChat();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    inputRef.current?.focus();

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open, sending]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || sending) return;
    setDraft("");
    await sendMessage(content);
  }

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget.form;
    if (form) form.requestSubmit();
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/45 backdrop-blur-[1px] transition-opacity duration-300 ease-out ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal={open}
        aria-hidden={!open}
        aria-labelledby="ai-assistant-title"
        className={`fixed inset-y-0 right-0 z-[61] flex w-[min(94vw,430px)] flex-col border-l border-border bg-surface-container-lowest shadow-[-12px_0_40px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-container-low px-4 py-3.5">
          <div className="min-w-0">
            <h2
              id="ai-assistant-title"
              className="truncate font-body-medium text-body-medium text-on-surface"
            >
              AI Assistant
            </h2>
            <p className="truncate font-body-default text-body-default text-secondary">
              Connected to Gemini
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={!open}
            title="Close AI assistant"
            aria-label="Close AI assistant"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition hover:bg-surface-variant hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:pointer-events-none"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-color:var(--color-outline-variant)_transparent] [scrollbar-width:thin]">
          <div className="flex flex-col gap-3">
            {messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <div key={message.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap break-words rounded-lg px-3.5 py-2.5 font-body-default text-body-default leading-relaxed ${
                      isUser
                        ? "bg-primary text-on-primary"
                        : "border border-outline-variant bg-surface-container-lowest text-on-surface"
                    }`}
                  >
                    <div>{message.content}</div>
                    {!isUser && message.ui?.type === "product_form" ? (
                      <ProductFormCard
                        ui={message.ui}
                        disabled={sending}
                        submitting={submittingFormId === message.ui.formId}
                        onSubmit={async (formId, values) => {
                          if (!values) return;
                          await submitProductForm(formId, values);
                        }}
                      />
                    ) : null}
                    {!isUser && message.ui?.type === "supplier_form" ? (
                      <SupplierFormCard
                        ui={message.ui}
                        disabled={sending}
                        submitting={submittingFormId === message.ui.formId}
                        onSubmit={async (formId, values, productNames) => {
                          if (!values) return false;
                          return submitSupplierForm(formId, values, productNames);
                        }}
                      />
                    ) : null}
                    {!isUser && message.ui?.type === "customer_form" ? (
                      <CustomerFormCard
                        ui={message.ui}
                        disabled={sending}
                        submitting={submittingFormId === message.ui.formId}
                        onSubmit={async (formId, values) => {
                          if (!values) return false;
                          return submitCustomerForm(formId, values);
                        }}
                      />
                    ) : null}
                    {!isUser && message.ui?.type === "purchase_form" ? (
                      <PurchaseFormCard
                        ui={message.ui}
                        disabled={sending}
                        submitting={submittingFormId === message.ui.formId}
                        onSubmit={async (formId, values, supplierName) => {
                          await submitPurchaseForm(formId, values, supplierName);
                        }}
                      />
                    ) : null}
                  </div>
                </div>
              );
            })}
            {sending ? (
              <div className="flex justify-start">
                <div className="max-w-[88%] rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-body-default text-body-default text-secondary">
                  Thinking...
                </div>
              </div>
            ) : null}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-border bg-surface-container-low px-4 py-3"
        >
          {error ? (
            <div className="mb-2 flex items-center justify-between gap-2 rounded-md border border-error/30 bg-error-container/30 px-2.5 py-2 text-[12px] text-error">
              <span className="truncate">{error}</span>
              <button
                type="button"
                onClick={clearError}
                className="shrink-0 rounded px-1 py-0.5 hover:bg-error/10"
              >
                Dismiss
              </button>
            </div>
          ) : null}
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={draft}
              disabled={!open || sending}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleInputKeyDown}
              maxLength={4000}
              rows={2}
              placeholder="Ask about sales, orders, payments..."
              aria-label="Message the AI assistant"
              className="max-h-32 min-h-11 flex-1 resize-y rounded-lg border border-input-border bg-input px-3 py-2.5 font-body-default text-body-default text-on-surface transition placeholder:text-secondary/90 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!open || sending || !draft.trim()}
              title={sending ? "Waiting for response" : "Send message"}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span className="material-symbols-outlined text-[19px]">{sending ? "hourglass_top" : "send"}</span>
            </button>
          </div>

          <p className="mt-2 truncate font-body-default text-body-default text-secondary">
            AI can make mistakes. Sales totals are gross non-cancelled order values.
          </p>
        </form>
      </aside>
    </>
  );
}
