'use client';

import { MessageSquare } from 'lucide-react';

interface ChatCalloutProps {
  onOpenChat: () => void;
}

export function ChatCallout({ onOpenChat }: ChatCalloutProps) {
  return (
    <section className="bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 sm:py-12 md:py-16 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-prose">
          <span className="font-label text-xs text-dark-primary">
            Scoped AI Assistant
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-semibold text-dark-on-surface tracking-tight text-balance">
            Have questions about my work?
          </h2>
          <p className="font-body text-[15px] leading-relaxed text-dark-on-surface-variant text-pretty">
            Launch the interactive assistant to ask about my 6+ years of full-stack AI engineering, multi-agent systems, education, or certifications. Off-topic questions are automatically filtered out.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenChat}
          className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-bold border border-accent-crimson transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MessageSquare className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Talk to Me</span>
        </button>
      </div>
    </section>
  );
}
