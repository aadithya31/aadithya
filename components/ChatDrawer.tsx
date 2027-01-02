'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Code2,
  Database,
  GraduationCap,
  Loader2,
  Mic,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import { PRESET_PROMPTS } from '@/lib/profile-data';
import { useSpeechToText } from '@/hooks/use-speech-to-text';

export interface RagSource {
  chunk_id: number;
  document_slug: string;
  document_title: string;
  category: string;
  section_title: string;
  snippet: string;
  vector_score: number;
  lexical_score: number;
  rrf_score: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isRefusal?: boolean;
  isError?: boolean;
  retryPrompt?: string;
  sources?: RagSource[];
}

interface ChatDrawerProps {
  open: boolean;
  messages: ChatMessage[];
  loading: boolean;
  onClose: () => void;
  onSendMessage: (text: string) => void;
  onClearConversation: () => void;
}

const PRESET_ICONS = {
  sparkles: Sparkles,
  school: GraduationCap,
  code: Code2,
};

export function ChatDrawer({
  open,
  messages,
  loading,
  onClose,
  onSendMessage,
  onClearConversation,
}: ChatDrawerProps) {
  const [input, setInput] = useState('');
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const voiceBaseRef = useRef('');

  const {
    isSupported: isSpeechSupported,
    isListening,
    error: speechError,
    start: startListening,
    stop: stopListening,
    clearError: clearSpeechError,
  } = useSpeechToText({
    onTranscript: (transcript) => {
      const base = voiceBaseRef.current.trimEnd();
      const combined = base ? `${base} ${transcript}` : transcript;
      setInput(combined.slice(0, 800));
    },
  });

  useEffect(() => {
    if (!open) {
      stopListening();
      clearSpeechError();
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = setTimeout(() => {
      if (window.matchMedia('(pointer: fine)').matches) {
        inputRef.current?.focus();
      }
    }, 120);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [open, onClose, stopListening, clearSpeechError]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, loading, open]);

  const handleToggleMic = () => {
    if (loading) return;
    if (isListening) {
      stopListening();
    } else {
      voiceBaseRef.current = input;
      startListening();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isListening) stopListening();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput('');
    voiceBaseRef.current = '';
    onSendMessage(trimmed);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-chat-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark-surface-dim/80 backdrop-blur-[2px]"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 h-dvh max-h-dvh w-full max-w-md bg-dark-surface-container-lowest text-dark-on-surface border-l border-grey-rule flex flex-col shadow-2xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 sm:py-4 border-b border-grey-rule bg-dark-surface-container-low shrink-0">
              <div className="min-w-0">
                <h2
                  id="ai-chat-drawer-title"
                  className="font-title text-lg sm:text-xl font-semibold text-dark-on-surface truncate"
                >
                  Chat with Aadithya
                </h2>
                <p className="font-label text-xs text-grey-score truncate">
                  FastAPI · PGVector Hybrid RAG
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={onClearConversation}
                    aria-label="Reset conversation"
                    title="Reset conversation"
                    className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-dark-surface-container text-grey-score border border-grey-rule transition-colors duration-150 hover:border-dark-primary hover:text-dark-primary cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI chat drawer"
                  className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-dark-surface-container text-dark-on-surface border border-grey-rule transition-colors duration-150 hover:border-dark-primary hover:text-dark-primary cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Suggested Prompt Buttons */}
            <div className="px-4 sm:px-6 py-2.5 sm:py-3.5 border-b border-grey-rule bg-dark-surface-container-low/50 flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 shrink-0">
              {PRESET_PROMPTS.map((preset) => {
                const Icon = PRESET_ICONS[preset.icon];
                return (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={loading}
                    onClick={() => onSendMessage(preset.question)}
                    className="inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-full bg-dark-surface-container text-dark-primary border border-grey-rule font-label text-xs transition-colors duration-150 hover:border-dark-primary hover:bg-dark-surface-container-high disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Chat Message History */}
            <div
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain portfolio-scroll p-4 sm:p-6 flex flex-col gap-3.5 sm:gap-4"
              aria-live="polite"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                const bubbleClasses = isUser
                  ? 'bg-dark-surface-container-high border-grey-rule ml-4 sm:ml-6'
                  : msg.isRefusal || msg.isError
                  ? 'bg-dark-error-container/30 border-accent-crimson mr-2 sm:mr-4'
                  : 'bg-dark-surface-container border-grey-rule mr-2 sm:mr-4';

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className={`p-3.5 sm:p-4 rounded-md border flex flex-col gap-1.5 min-w-0 ${bubbleClasses}`}
                  >
                    <span
                      className={`font-label text-xs font-bold ${
                        isUser ? 'text-grey-score' : 'text-dark-primary'
                      }`}
                    >
                      {isUser
                        ? 'You'
                        : msg.isError
                        ? 'Connection Notice'
                        : msg.isRefusal
                        ? 'Aadithya · Off-topic'
                        : 'Aadithya'}
                    </span>
                    <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant whitespace-pre-wrap break-words">
                      {msg.text}
                    </p>
                    {!isUser &&
                      !msg.isRefusal &&
                      !msg.isError &&
                      msg.sources &&
                      msg.sources.length > 0 && (
                        <div className="pt-2 mt-1 border-t border-grey-rule/60 flex flex-col gap-1.5">
                          <span className="inline-flex items-center gap-1 font-label text-[10px] uppercase tracking-wider text-grey-score">
                            <Database className="w-3 h-3 text-dark-primary" aria-hidden="true" />
                            <span>PGVector Sources</span>
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {msg.sources.map((src) => (
                              <span
                                key={src.chunk_id}
                                title={`${src.document_title} — ${src.section_title} (cosine ${(src.vector_score * 100).toFixed(0)}%)`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-dark-surface-container-low border border-grey-rule font-label text-[11px] text-dark-on-surface-variant max-w-full truncate"
                              >
                                <span className="truncate">{src.section_title}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    {msg.isError && msg.retryPrompt && (
                      <div className="pt-1">
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() => onSendMessage(msg.retryPrompt!)}
                          className="font-label text-xs text-dark-primary hover:underline underline-offset-4 cursor-pointer"
                        >
                          Retry question
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {loading && (
                <div className="p-4 rounded-md bg-dark-surface-container border border-grey-rule mr-4 flex items-center gap-2.5">
                  <Loader2
                    className="w-4 h-4 text-dark-primary animate-spin shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-label text-xs text-grey-score">
                    Thinking...
                  </span>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Chat Input Footer */}
            <form
              onSubmit={handleSubmit}
              className="px-4 sm:px-6 pt-3.5 sm:pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-grey-rule bg-dark-surface-container-low flex flex-col gap-2 shrink-0"
            >
              <div className="flex items-center justify-between gap-2 min-h-4">
                <label
                  htmlFor="portfolio-chat-input"
                  className="font-label text-xs text-grey-score"
                >
                  Ask me a question
                </label>
                {isListening && (
                  <span
                    role="status"
                    aria-live="polite"
                    className="font-label text-[11px] text-dark-error"
                  >
                    Listening...
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  id="portfolio-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => {
                    if (speechError) clearSpeechError();
                    setInput(e.target.value);
                  }}
                  placeholder={
                    isListening
                      ? 'Listening... speak your question'
                      : 'e.g., How did you scale to 10,000+ users?'
                  }
                  maxLength={800}
                  disabled={loading}
                  className="flex-1 min-w-0 min-h-11 px-3.5 sm:px-4 py-2.5 rounded bg-dark-surface-container text-dark-on-surface placeholder:text-grey-score border border-grey-rule font-body text-base sm:text-[15px] focus:border-accent-crimson focus:ring-1 focus:ring-accent-crimson focus:outline-none disabled:opacity-60"
                />
                {isSpeechSupported && (
                  <button
                    type="button"
                    onClick={handleToggleMic}
                    disabled={loading}
                    aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                    aria-pressed={isListening}
                    title={isListening ? 'Stop listening' : 'Ask with voice'}
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors duration-150 shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      isListening
                        ? 'bg-dark-error-container/40 text-dark-error border-dark-error animate-pulse motion-reduce:animate-none'
                        : 'bg-dark-surface-container text-dark-on-surface border-grey-rule hover:border-dark-primary hover:text-dark-primary'
                    }`}
                  >
                    {isListening ? (
                      <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ) : (
                      <Mic className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                )}
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-bold border border-accent-crimson transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Send</span>
                  <span className="sr-only sm:hidden">Send message</span>
                </button>
              </div>
              {speechError && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-label text-[11px] text-dark-error"
                >
                  {speechError}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
