"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

export function ChatWidget() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streaming, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(raw: string) {
    const text = raw.trim().slice(0, 1500);
    if (!text || streaming) return;

    const history: Msg[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setError(null);
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12), lang }),
      });

      if (!res.ok || !res.body) {
        setMessages(history);
        setError(t.chat.error);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const next = prev.slice();
          next[next.length - 1] = { role: "assistant", content: acc };
          return next;
        });
      }

      if (!acc.trim()) {
        setMessages(history);
        setError(t.chat.error);
      }
    } catch {
      setMessages(history);
      setError(t.chat.error);
    } finally {
      setStreaming(false);
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void send(input);
  }

  return (
    <div className="fixed bottom-5 right-4 z-[80] flex flex-col items-end gap-3 sm:right-5">
      <AnimatePresence>
        {open ? (
          <motion.div
            key="chat-panel"
            role="dialog"
            aria-label={t.chat.title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass flex h-[min(72vh,560px)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl"
          >
            <div className="glass-dark flex items-start justify-between gap-3 p-4 text-white">
              <div>
                <div className="flex items-center gap-2 font-display text-sm font-bold">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
                    <Icon name="sparkles" size={15} />
                  </span>
                  {t.chat.title}
                </div>
                <p className="mt-1 text-xs text-white/75">{t.chat.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.chat.close}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-white/20 p-4"
              aria-live="polite"
            >
              <div className="mr-auto max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm">
                {t.chat.greeting}
              </div>

              {messages.length === 0 ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {t.chat.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      className="rounded-full border border-brand/20 bg-white/70 px-3 py-1.5 text-[0.72rem] font-semibold text-brand transition-colors hover:bg-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : null}

              {messages.map((msg, i) => {
                const isUser = msg.role === "user";
                const isTyping =
                  !isUser && streaming && !msg.content && i === messages.length - 1;
                if (isTyping) {
                  return (
                    <div
                      key={i}
                      className="mr-auto inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm text-muted shadow-sm"
                    >
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand" />
                    </div>
                  );
                }
                return (
                  <div
                    key={i}
                    className={
                      isUser
                        ? "ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 text-sm leading-relaxed text-white"
                        : "mr-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm"
                    }
                  >
                    {msg.content}
                  </div>
                );
              })}
            </div>

            {error ? (
              <p className="border-t border-line/60 bg-red-50 px-4 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            ) : null}

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-line/60 bg-white/70 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.chat.placeholder}
                maxLength={1500}
                aria-label={t.chat.placeholder}
                className="flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              <button
                type="submit"
                disabled={streaming || !input.trim()}
                aria-label={t.chat.send}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icon name="send" size={17} />
              </button>
            </form>
            <p className="bg-white/70 px-4 pb-3 text-[0.65rem] leading-snug text-muted">
              {t.chat.demoNote}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? t.chat.close : t.chat.open}
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl shadow-brand/30 transition-transform hover:scale-105 hover:bg-brand-deep"
      >
        <Icon name={open ? "close" : "chat"} size={24} />
        {!open ? (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-mist bg-accent" />
        ) : null}
      </button>
    </div>
  );
}
