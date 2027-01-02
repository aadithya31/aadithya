'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './Navbar';
import { KineticHero } from './KineticHero';
import { TechMarquee } from './TechMarquee';
import { ExperienceSection } from './ExperienceSection';
import { SkillsSection } from './SkillsSection';
import { EducationCertsSection } from './EducationCertsSection';
import { ChatCallout } from './ChatCallout';
import { Footer } from './Footer';
import { ChatDrawer, type ChatMessage } from './ChatDrawer';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi, I'm Aadithya! Ask me anything about my work at Harman International, my AI & Full-Stack tech stack, multi-agent & RAG systems, education, or AWS certification. I keep this chat strictly focused on my portfolio.",
};

function createChatSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `ses_${crypto.randomUUID().replace(/-/g, '')}`;
  }
  return `ses_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
}

export function PortfolioApp() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  const sessionIdRef = useRef<string>(createChatSessionId());

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const openChat = useCallback(() => {
    setDrawerOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const handleClearConversation = useCallback(() => {
    abortRef.current?.abort();
    setLoading(false);
    sessionIdRef.current = createChatSessionId();
    setMessages([WELCOME_MESSAGE]);
  }, []);

  const handleSendMessage = useCallback(async (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const historySnapshot = messagesRef.current
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: historySnapshot,
          sessionId: sessionIdRef.current,
        }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        isRefusal?: boolean;
        sources?: ChatMessage['sources'];
        error?: string;
      } | null;

      if (!response.ok) {
        const errorText =
          data?.error || 'Unable to get a response right now. Please try again.';
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text: errorText,
            isError: true,
            retryPrompt: text,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: 'assistant',
          text:
            data?.reply ||
            "I keep this chat strictly focused on my portfolio. Feel free to ask me about my experience, skills, education, or AWS certification.",
          isRefusal: Boolean(data?.isRefusal),
          sources: Array.isArray(data?.sources) ? data.sources : undefined,
        },
      ]);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Network error while reaching the AI assistant. Please check your connection and try again.',
          isError: true,
          retryPrompt: text,
        },
      ]);
    } finally {
      if (abortRef.current === controller) {
        setLoading(false);
        abortRef.current = null;
      }
    }
  }, []);

  const handleAskPreset = useCallback(
    (question: string) => {
      setDrawerOpen(true);
      void handleSendMessage(question);
    },
    [handleSendMessage]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh crimson-atmosphere flex flex-col">
        <Navbar onOpenChat={openChat} />

        <main id="top" className="flex-1">
          <KineticHero onOpenChat={openChat} />
          <TechMarquee />
          <ExperienceSection onAskPreset={handleAskPreset} />
          <SkillsSection onAskPreset={handleAskPreset} />
          <EducationCertsSection />
          <ChatCallout onOpenChat={openChat} />
        </main>

        <Footer />

        <ChatDrawer
          open={drawerOpen}
          messages={messages}
          loading={loading}
          onClose={closeChat}
          onSendMessage={handleSendMessage}
          onClearConversation={handleClearConversation}
        />
      </div>
    </MotionConfig>
  );
}
