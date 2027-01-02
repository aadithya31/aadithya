import { NextRequest, NextResponse } from 'next/server';

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

export interface RagSourceItem {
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

interface BackendChatResponse {
  reply?: string;
  isRefusal?: boolean;
  sources?: RagSourceItem[];
  provider?: string;
  model?: string;
  retrievalMode?: string;
  latencyMs?: number;
  error?: string;
  detail?: string;
}

const MAX_MESSAGE_LENGTH = 800;
const MAX_HISTORY_ITEMS = 8;

const PLACEHOLDER_KEYS = new Set([
  '',
  'my_gemini_api_key',
  'your_gemini_api_key',
  'my_openai_api_key',
  'your_openai_api_key',
  'my_opencode_api_key',
  'your_opencode_api_key',
  'my_llm_api_key',
  'your_llm_api_key',
]);

function getCleanKey(raw: string | undefined): string {
  const val = (raw ?? '').trim();
  return PLACEHOLDER_KEYS.has(val.toLowerCase()) ? '' : val;
}

function getBackendBaseUrl(): string {
  return (process.env.PORTFOLIO_BACKEND_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');
}

export async function GET() {
  const backendUrl = getBackendBaseUrl();
  try {
    const res = await fetch(`${backendUrl}/health`, { cache: 'no-store' });
    const data = await res.json();
    return NextResponse.json({ backendUrl, ...data }, { status: res.status });
  } catch {
    return NextResponse.json(
      {
        status: 'offline',
        backendUrl,
        error: `Cannot reach portfolio-backend at ${backendUrl}. Start FastAPI on port 8000.`,
      },
      { status: 503 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as {
      message?: unknown;
      history?: unknown;
      sessionId?: unknown;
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
              typeof (item as ChatHistoryItem).text === 'string' &&
              (item as ChatHistoryItem).text.trim().length > 0
          )
          .slice(-MAX_HISTORY_ITEMS)
          .map((item) => ({
            role: item.role,
            text: item.text.slice(0, MAX_MESSAGE_LENGTH),
          }))
      : [];

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    const sessionId =
      typeof body?.sessionId === 'string' ? body.sessionId.trim().slice(0, 128) : '';
    if (sessionId) headers['X-Session-Id'] = sessionId;

    const geminiKey = getCleanKey(process.env.GEMINI_API_KEY);
    const openaiKey = getCleanKey(
      process.env.OPENAI_API_KEY || process.env.LLM_API_KEY || process.env.OPENCODE_API_KEY
    );
    if (geminiKey) headers['X-Gemini-Api-Key'] = geminiKey;
    if (openaiKey) headers['X-OpenAI-Api-Key'] = openaiKey;

    const backendUrl = getBackendBaseUrl();
    let backendRes: Response;
    try {
      backendRes = await fetch(`${backendUrl}/api/chat`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ message, history }),
        cache: 'no-store',
      });
    } catch {
      return NextResponse.json(
        {
          error: `Cannot connect to the FastAPI + PGVector RAG backend at ${backendUrl}. Ensure portfolio-backend is running.`,
        },
        { status: 503 }
      );
    }

    const data = (await backendRes.json().catch(() => null)) as BackendChatResponse | null;

    if (!backendRes.ok) {
      const errMsg =
        data?.error ||
        data?.detail ||
        'The FastAPI RAG assistant encountered an error. Please try again.';
      return NextResponse.json({ error: errMsg }, { status: backendRes.status });
    }

    if (!data?.reply) {
      return NextResponse.json(
        { error: 'The RAG backend returned an empty response. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      reply: data.reply,
      isRefusal: Boolean(data.isRefusal),
      sources: Array.isArray(data.sources) ? data.sources : [],
      provider: data.provider ?? 'rag',
      model: data.model ?? '',
      retrievalMode: data.retrievalMode ?? 'hybrid_pgvector_rrf',
      latencyMs: data.latencyMs ?? 0,
    });
  } catch (err) {
    console.error('[api/chat] Proxy error:', err);
    return NextResponse.json(
      { error: 'Unable to reach the AI assistant right now. Please try again.' },
      { status: 500 }
    );
  }
}
