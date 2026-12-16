import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, RotateCcw, Send, Sparkles, Trash2, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useGemini } from '../../hooks/useGemini';
import { renderSafeMarkdownLite } from '../../lib/sanitize';

const SUGGESTED_QUESTIONS = [
  'What projects has Apurva built?',
  "What is Apurva's tech stack?",
  'Tell me about the SunBeam internship',
  'What awards & certifications does Apurva have?',
];

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, isStreaming, error, lastFailedPrompt, sendMessage, clearChat } =
    useGemini();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isStreaming]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || isStreaming) return;
    const text = draft;
    setDraft('');
    sendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const showSuggestions = messages.length <= 1 && !isStreaming;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Launcher with Pulse/Glow */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Ask Apurva's AI assistant"
        aria-expanded={open}
        aria-controls="gemini-chat-panel"
        className="relative inline-flex items-center gap-2.5 rounded-full border border-violet-400/50 bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-3.5 text-sm font-semibold text-white shadow-violet"
      >
        <span
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-violet-500/30"
          aria-hidden="true"
        />
        <MessageSquare className="h-4 w-4" />
        <span>Ask AI</span>
      </motion.button>

      {/* Glassmorphic Spring Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            id="gemini-chat-panel"
            role="dialog"
            aria-label="Apurva's AI assistant"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="glass-panel fixed inset-0 z-50 flex flex-col overflow-hidden bg-[var(--surface-solid)]/95 shadow-glass sm:inset-auto sm:bottom-20 sm:right-5 sm:h-[580px] sm:max-h-[76vh] sm:w-[400px] sm:rounded-3xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-elevated)]/80 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={PORTFOLIO_DATA.profile.avatarPath}
                    alt={PORTFOLIO_DATA.profile.shortName}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-xl border border-violet-400/40 object-cover object-top"
                  />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface-solid)] bg-emerald-400"
                    title="Online"
                  />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold">
                    Ask {PORTFOLIO_DATA.profile.shortName}&apos;s AI
                  </h2>
                  <p className="flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                    <Sparkles className="h-3 w-3" />
                    <span>Online · Portfolio-grounded</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label="Clear conversation"
                  title="Clear chat"
                  className="grid h-8 w-8 place-items-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition hover:border-violet-400 hover:text-[var(--text)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat panel"
                  className="grid h-8 w-8 place-items-center rounded-xl border border-[var(--border)] text-[var(--text-muted)] transition hover:border-violet-400 hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Message Log */}
            <div
              className="flex-1 space-y-3 overflow-y-auto bg-[var(--bg)]/60 p-4"
              role="log"
              aria-live="polite"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const isWaitingFirstToken = !isUser && !msg.text && isStreaming;

                return (
                  <motion.div
                    key={msg.id}
                    data-msg-role={msg.role}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {isUser ? (
                      <div className="max-w-[84%] rounded-2xl rounded-br-sm bg-gradient-to-r from-violet-600 to-purple-600 px-3.5 py-2.5 text-sm text-white">
                        {msg.text}
                      </div>
                    ) : isWaitingFirstToken ? (
                      <div
                        className="glass-panel inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm px-4 py-3"
                        aria-label="Assistant is typing"
                      >
                        <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.2s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.1s]" />
                        <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400" />
                      </div>
                    ) : (
                      <div
                        className="glass-panel prose-chat max-w-[88%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text)] [&_a]:text-violet-400 [&_a]:underline [&_code]:rounded [&_code]:bg-violet-500/15 [&_code]:px-1 [&_code]:font-mono [&_code]:text-xs [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-4 [&_p+p]:mt-2 [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-4"
                        dangerouslySetInnerHTML={{
                          __html: renderSafeMarkdownLite(msg.text),
                        }}
                      />
                    )}
                  </motion.div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion Chips */}
            {showSuggestions && (
              <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[var(--bg)]/80 px-3.5 py-2.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-violet-500/35 bg-violet-500/10 px-3 py-1 text-xs text-violet-300 transition hover:bg-violet-600 hover:text-white"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Error Banner with Retry */}
            {error && (
              <div
                role="alert"
                className="flex items-center justify-between gap-2 border-t border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs text-red-300"
              >
                <span>{error}</span>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={() => sendMessage(lastFailedPrompt, true)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-red-400/50 px-2.5 py-1 font-semibold hover:bg-red-500/20"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Retry</span>
                  </button>
                )}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 border-t border-[var(--border)] bg-[var(--surface-solid)] p-3"
            >
              <label htmlFor="chatbot-input" className="sr-only">
                Ask a question about Apurva
              </label>
              <textarea
                ref={inputRef}
                id="chatbot-input"
                rows={1}
                maxLength={600}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about backend skills, projects..."
                className="max-h-28 flex-1 resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none transition focus:border-violet-400"
              />
              <button
                type="submit"
                disabled={isStreaming || !draft.trim()}
                aria-label="Send message"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
