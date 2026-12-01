"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

type AiAssistantDrawerProps = {
  open: boolean;
  onClose: () => void;
};

type PreviewMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const PREVIEW_MESSAGES: PreviewMessage[] = [
  {
    id: "preview-welcome",
    role: "assistant",
    content: "Hi! This is a UI preview of the AI Assistant panel.",
  },
  {
    id: "preview-question",
    role: "user",
    content: "Show me low-stock alerts",
  },
  {
    id: "preview-reply",
    role: "assistant",
    content: "Responses are disabled. This area is reserved for future assistant replies.",
  },
];

export function AiAssistantDrawer({ open, onClose }: AiAssistantDrawerProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    inputRef.current?.focus();

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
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
            <p className="truncate font-body-default text-body-default text-secondary">UI preview</p>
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
            {PREVIEW_MESSAGES.map((message) => {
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
                    {message.content}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-border bg-surface-container-low px-4 py-3"
        >
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={draft}
              disabled={!open}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={handleInputKeyDown}
              maxLength={1200}
              rows={2}
              placeholder="Type a message (UI preview)"
              aria-label="Message the AI assistant"
              className="max-h-32 min-h-11 flex-1 resize-y rounded-lg border border-input-border bg-input px-3 py-2.5 font-body-default text-body-default text-on-surface transition placeholder:text-secondary/90 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
            <button
              type="submit"
              disabled
              title="Chat is disabled in this UI preview"
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <span className="material-symbols-outlined text-[19px]">send</span>
            </button>
          </div>

          <p className="mt-2 truncate font-body-default text-body-default text-secondary">
            UI preview only — no chat service is connected.
          </p>
        </form>
      </aside>
    </>
  );
}
