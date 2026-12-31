import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';
import { PROFILE_SYSTEM_CONTEXT } from '@/lib/profile-data';

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface ScopedChatResult {
  reply: string;
  isRefusal: boolean;
}

const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_ITEMS = 8;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as {
      message?: unknown;
      history?: unknown;
    } | null;

    const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
    if (!rawMessage) {
      return NextResponse.json(
        { error: 'Please enter a question before sending.' },
        { status: 400 }
      );
    }

    const message = rawMessage.slice(0, MAX_MESSAGE_LENGTH);

    const history: ChatHistoryItem[] = Array.isArray(body?.history)
      ? body.history
          .filter(
            (item): item is ChatHistoryItem =>
              typeof item === 'object' &&
              item !== null &&
              ((item as ChatHistoryItem).role === 'user' ||
                (item as ChatHistoryItem).role === 'assistant') &&
              typeof (item as ChatHistoryItem).text === 'string'
          )
          .slice(-MAX_HISTORY_ITEMS)
          .map((item) => ({
            role: item.role,
            text: item.text.slice(0, MAX_MESSAGE_LENGTH),
          }))
      : [];

    const conversationContext =
      history.length > 0
        ? `RECENT CONVERSATION:\n${history
            .map((h) => `${h.role === 'user' ? 'Visitor' : 'Assistant'}: ${h.text}`)
            .join('\n')}\n\nNEW VISITOR QUESTION:\n${message}`
        : message;

    const ai = getGeminiClient();

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: PROFILE_SYSTEM_CONTEXT,
      input: conversationContext,
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            reply: {
              type: 'string',
              description:
                'Direct, helpful plain-text answer strictly scoped to Aadithya Aman, or a polite refusal redirecting back to his portfolio.',
            },
            isRefusal: {
              type: 'boolean',
              description:
                'True if the question is unrelated to Aadithya Aman and was declined; false otherwise.',
            },
          },
          required: ['reply', 'isRefusal'],
        },
      },
      store: false,
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return NextResponse.json(
        { error: 'The assistant returned an empty response. Please try again.' },
        { status: 502 }
      );
    }

    let parsed: ScopedChatResult;
    try {
      const json = JSON.parse(rawText) as Partial<ScopedChatResult>;
      parsed = {
        reply: typeof json.reply === 'string' ? json.reply : rawText,
        isRefusal: Boolean(json.isRefusal),
      };
    } catch {
      parsed = {
        reply: rawText,
        isRefusal: false,
      };
    }

    return NextResponse.json(parsed);
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Unexpected server error.';
    const lower = errorMessage.toLowerCase();

    if (lower.includes('api key') || lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
      return NextResponse.json(
        {
          error:
            'The AI assistant is temporarily unavailable. Please verify that GEMINI_API_KEY is configured in Settings > Secrets.',
        },
        { status: 503 }
      );
    }

    if (lower.includes('resource_exhausted') || lower.includes('429')) {
      return NextResponse.json(
        {
          error: 'Rate limit reached for the AI assistant. Please wait a moment and try again.',
        },
        { status: 429 }
      );
    }

    console.error('[api/chat] Error:', err);
    return NextResponse.json(
      { error: 'Unable to reach the AI assistant right now. Please try again.' },
      { status: 500 }
    );
  }
}
