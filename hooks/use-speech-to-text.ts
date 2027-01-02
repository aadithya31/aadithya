'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

interface SpeechRecognitionAlternativeLike {
  readonly transcript: string;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionResultListLike {
  readonly length: number;
  [index: number]: SpeechRecognitionResultLike;
}

interface SpeechRecognitionEventLike extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionErrorEventLike extends Event {
  readonly error: string;
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: ((this: SpeechRecognitionLike, ev: Event) => unknown) | null;
  onend: ((this: SpeechRecognitionLike, ev: Event) => unknown) | null;
  onresult:
    | ((this: SpeechRecognitionLike, ev: SpeechRecognitionEventLike) => unknown)
    | null;
  onerror:
    | ((this: SpeechRecognitionLike, ev: SpeechRecognitionErrorEventLike) => unknown)
    | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null;
}

const subscribeNoop = () => () => {};
const getSupportedSnapshot = () => getSpeechRecognitionConstructor() !== null;
const getServerSupportedSnapshot = () => false;

function mapSpeechError(code: string): string | null {
  switch (code) {
    case 'aborted':
      return null;
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Microphone access denied. Please allow mic permissions.';
    case 'no-speech':
      return 'No speech detected. Tap the mic to try again.';
    case 'audio-capture':
      return 'No microphone found on this device.';
    case 'network':
      return 'Speech recognition network error. Try again.';
    default:
      return 'Voice input failed. Please try again.';
  }
}

interface UseSpeechToTextOptions {
  lang?: string;
  onTranscript: (transcript: string, isFinal: boolean) => void;
}

export function useSpeechToText({
  lang = 'en-US',
  onTranscript,
}: UseSpeechToTextOptions) {
  const isSupported = useSyncExternalStore(
    subscribeNoop,
    getSupportedSnapshot,
    getServerSupportedSnapshot
  );

  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const onTranscriptRef = useRef(onTranscript);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  const stop = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
      recognitionRef.current = null;
      try {
        recognition.stop();
      } catch {
        // Ignore if recognition has already stopped
      }
    }
    setIsListening(false);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const start = useCallback(() => {
    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) return;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore stale instance cleanup errors
      }
      recognitionRef.current = null;
    }

    setError(null);

    const recognition = new Ctor();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let fullTranscript = '';
      let isFinal = false;

      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result[0]) {
          fullTranscript += result[0].transcript;
        }
        if (i >= event.resultIndex && result.isFinal) {
          isFinal = true;
        }
      }

      const trimmed = fullTranscript.trim();
      if (trimmed) {
        onTranscriptRef.current(trimmed, isFinal);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      const message = mapSpeechError(event.error);
      if (message) {
        setError(message);
      }
      setIsListening(false);
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setError('Could not start voice input. Please try again.');
    }
  }, [lang]);

  useEffect(() => {
    return () => {
      const recognition = recognitionRef.current;
      if (recognition) {
        recognitionRef.current = null;
        try {
          recognition.abort();
        } catch {
          // Ignore unmount cleanup errors
        }
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    error,
    start,
    stop,
    clearError,
  };
}
