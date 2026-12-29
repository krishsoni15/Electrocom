'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Copy,
  Check,
  RotateCcw,
  Trash2,
  Square,
  ExternalLink,
  AlertCircle,
  BookOpen,
  Bot,
  User,
} from 'lucide-react';

interface Citation {
  id: string;
  index: number;
  title: string;
  product: string;
  section: string;
  category: string;
  sourceUrl: string;
  documentType: string;
  excerpt: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  provider?: string;
  isFallback?: boolean;
  notice?: string | null;
  citations?: Citation[];
  timestamp: string;
}

const SUGGESTED_QUESTIONS = [
  'Which software is suitable for my business?',
  'What is the difference between EasyGST and EasyACC?',
  'Does EasyOFFICE work on the cloud?',
  'Can I manage inventory using EasyACC?',
  'How does GST reconciliation work?',
  'Can multiple users access EasyOFFICE?',
  'How can I request a software demo?',
];

const PRODUCT_FILTERS = ['ALL', 'EasyOFFICE', 'EasyGST', 'EasyACC', 'EasyTAX', 'EasyTDS', 'EasyAudit', 'EasyCMA'];

// Safe inline markdown renderer (zero dangerouslySetInnerHTML)
function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-[#091B36]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] text-[#091B36]">{part.slice(1, -1)}</code>;
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function SafeMarkdown({ content }: { content: string }) {
  const lines = content.split('\n');
  return (
    <div className="space-y-2 text-sm leading-relaxed text-slate-700">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={i} className="pt-1 text-sm font-semibold text-[#091B36]">
              {renderInline(trimmed.slice(4))}
            </h4>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h3 key={i} className="pt-1 text-[15px] font-bold text-[#091B36]">
              {renderInline(trimmed.slice(3))}
            </h3>
          );
        }
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
              <span>{renderInline(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={i}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

interface ChatWorkspaceProps {
  compact?: boolean;
  initialQuery?: string;
}

export function ChatWorkspace({ compact = false, initialQuery }: ChatWorkspaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(initialQuery || '');
  const [productFilter, setProductFilter] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('electro_ai_history');
      if (saved && !compact) {
        setMessages(JSON.parse(saved));
      }
    } catch {}
  }, [compact]);

  useEffect(() => {
    try {
      if (!compact && messages.length > 0) {
        sessionStorage.setItem('electro_ai_history', JSON.stringify(messages.slice(-20)));
      }
    } catch {}
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, compact]);

  async function sendMessage(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setError(null);
    setInput('');

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          query: q,
          productFilter,
          history: messages.slice(-4).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      const data = await res.json();
      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: data.answer,
        provider: data.provider,
        isFallback: data.isFallback,
        notice: data.notice,
        citations: data.citations || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setError('Generation stopped by user.');
      } else {
        setError('Unable to reach assistant endpoint. Please try again.');
      }
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function stopGeneration() {
    abortRef.current?.abort();
  }

  function clearConversation() {
    setMessages([]);
    setError(null);
    try {
      sessionStorage.removeItem('electro_ai_history');
    } catch {}
  }

  function regenerateLast() {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUser || loading) return;
    setMessages((prev) => {
      const idx = prev.map((m) => m.role).lastIndexOf('assistant');
      return idx >= 0 ? prev.slice(0, idx) : prev;
    });
    sendMessage(lastUser.content);
  }

  function copyAnswer(id: string, text: string) {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  }

  return (
    <div className={`flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white ${compact ? 'h-[580px]' : 'h-[72vh] min-h-[560px]'}`}>
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F5F8FC] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#091B36] text-white">
            <Bot className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#091B36]">Electro AI</div>
            <div className="text-[11px] text-slate-500">Grounded RAG Demo · English / हिन्दी / ગુજરાતી</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            aria-label="Filter knowledge base by product"
            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700"
          >
            {PRODUCT_FILTERS.map((p) => (
              <option key={p} value={p}>
                {p === 'ALL' ? 'All products' : p}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={clearConversation}
            title="Clear conversation"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-800"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="space-y-4 py-4">
            <div className="max-w-md">
              <h3 className="text-base font-semibold text-[#091B36]">Ask anything about Electrocom software</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Answers are retrieved from the verified, archived documentation of <strong>electrocom.in</strong> and{' '}
                <strong>easyofficesoftware.com</strong> with clickable source citations. Independent demonstration assistant.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.slice(0, compact ? 4 : 7).map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-[#2563EB]/40 hover:bg-blue-50/50 hover:text-[#091B36]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.role === 'assistant' && (
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#091B36] text-white">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              <div
                className={`max-w-[88%] rounded-xl px-4 py-3 ${
                  m.role === 'user'
                    ? 'bg-[#091B36] text-sm text-white'
                    : 'border border-slate-200 bg-slate-50/70 text-slate-800'
                }`}
              >
                {m.role === 'assistant' && m.isFallback && (
                  <div className="mb-2 flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span>{m.notice || 'Offline verified knowledge search mode'}</span>
                  </div>
                )}

                {m.role === 'user' ? (
                  <p className="whitespace-pre-wrap">{m.content}</p>
                ) : (
                  <SafeMarkdown content={m.content} />
                )}

                {m.role === 'assistant' && m.citations && m.citations.length > 0 && (
                  <div className="mt-3 border-t border-slate-200 pt-2.5">
                    <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Source Citations ({m.citations.length})
                    </div>
                    <div className="space-y-1">
                      {m.citations.slice(0, 4).map((c) => (
                        <a
                          key={c.id}
                          href={c.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] text-slate-700 transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                        >
                          <span className="truncate">
                            <span className="font-semibold text-[#091B36]">[{c.index}]</span> {c.title}{' '}
                            <span className="text-slate-400">· {c.product}</span>
                          </span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {m.role === 'assistant' && (
                  <div className="mt-2.5 flex items-center gap-3 text-[11px] text-slate-500">
                    <span>{m.timestamp}</span>
                    {m.provider && <span className="capitalize">Source: {m.provider.replace('_', ' ')}</span>}
                    <button
                      type="button"
                      onClick={() => copyAnswer(m.id, m.content)}
                      className="inline-flex items-center gap-1 hover:text-[#091B36]"
                    >
                      {copiedId === m.id ? <Check className="h-3 w-3 text-[#16A34A]" /> : <Copy className="h-3 w-3" />}
                      {copiedId === m.id ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={regenerateLast}
                      className="inline-flex items-center gap-1 hover:text-[#091B36]"
                    >
                      <RotateCcw className="h-3 w-3" /> Retry
                    </button>
                  </div>
                )}
              </div>
              {m.role === 'user' && (
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-200 text-slate-700">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#2563EB]" />
            Searching verified Electrocom knowledge base…
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="border-t border-slate-200 bg-white p-3"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about EasyOFFICE, EasyGST, EasyACC, versions, or support…"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            disabled={loading}
          />
          {loading ? (
            <button
              type="button"
              onClick={stopGeneration}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-slate-800 px-3.5 text-xs font-semibold text-white hover:bg-slate-900"
            >
              <Square className="h-3.5 w-3.5 fill-current" /> Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" /> Send
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

