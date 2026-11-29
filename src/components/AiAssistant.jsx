import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { useLocale } from "../locale-context";
import { AI_ASSISTANT_URL } from "../constants";

export default function AiAssistant() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text) => {
    const message = text.trim();
    if (!message || loading) return;

    // sem as mensagens que falharam, e só as últimas 10
    const history = messages.filter((m) => !m.error).slice(-10);
    const userMessage = { sender: "user", text: message };
    setMessages((m) => [...m, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(AI_ASSISTANT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const data = await res.json();
      if (!res.ok || !data.reply) throw new Error(data.error || res.statusText);
      setMessages((m) => [...m, { sender: "ai", text: data.reply }]);
    } catch (error) {
      console.error("AI assistant request failed:", error);
      setMessages((m) => [
        ...m.map((x) => (x === userMessage ? { ...x, error: true } : x)),
        { sender: "ai", text: t.aiError, error: true },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={t.aiTitle}
          className="fixed bottom-28 right-5 z-40 flex h-[28rem] max-h-[70vh] w-[calc(100%-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
            <div>
              <p className="font-display text-sm font-bold text-neutral-900">{t.aiTitle}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">{t.aiSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            >
              <X size={16} />
            </button>
          </div>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {messages.length === 0 && (
              <div className="space-y-2">
                <p className="text-neutral-600">{t.aiWelcome}</p>
                {t.aiSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="block w-full rounded-xl border border-neutral-200 px-3 py-2 text-left text-xs text-neutral-700 transition-colors hover:bg-neutral-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 leading-relaxed ${
                  m.sender === "user"
                    ? "ml-auto bg-neutral-900 text-white"
                    : "bg-neutral-100 text-neutral-800"
                }`}
              >
                {m.text}
              </p>
            ))}

            {loading && <p className="w-fit rounded-2xl bg-neutral-100 px-3.5 py-2 text-neutral-500">{t.aiThinking}</p>}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-neutral-100 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder={t.aiPlaceholder}
              aria-label={t.aiPlaceholder}
              className="flex-1 rounded-full border border-neutral-200 px-4 py-2 text-sm outline-none focus:border-neutral-900"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.aiSend}
              className="rounded-full bg-neutral-900 p-2.5 text-white transition-colors hover:bg-neutral-800 disabled:opacity-40"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={t.aiTitle}
        aria-expanded={open}
        className="fixed bottom-16 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/95 px-3.5 py-2 text-xs font-medium text-white shadow-lg shadow-neutral-900/10 transition-transform hover:bg-neutral-900 active:scale-95"
      >
        {open ? <X size={13} /> : <MessageCircle size={13} />}
        <span>{t.aiButton}</span>
      </button>
    </>
  );
}