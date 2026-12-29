'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, Bot, ExternalLink } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  product: string;
  sourceUrl: string;
}

const PRODUCTS = ['ALL', 'EasyOFFICE', 'EasyGST', 'EasyACC', 'EasyTAX', 'EasyTDS', 'EasyAudit', 'EasyCMA'];

export default function FaqPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState('ALL');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ type: 'faqs', product, q: query });
    fetch(`/api/knowledge?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setFaqs(data.faqs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query, product]);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Verified FAQ Archive</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">Frequently Asked Questions</h1>
          <p className="mt-2 text-sm text-[#475467]">
            Extracted directly from the structured FAQPage schema on <code>easyofficesoftware.com/faq</code> and deduplicated automatically.
          </p>
        </div>
        <Link
          href="/ai-assistant"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#091B36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#102A4F]"
        >
          <Bot className="h-4 w-4 text-[#38BDF8]" /> Ask Electro AI
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search verified FAQs (e.g., GSTR-2B, TDS, LAN, ITR, EasyACC)…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>
        <select
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          aria-label="Filter FAQs by product"
          className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700"
        >
          {PRODUCTS.map((p) => (
            <option key={p} value={p}>
              {p === 'ALL' ? 'All products' : p}
            </option>
          ))}
        </select>
      </div>

      <div className="text-xs text-slate-500">
        {loading ? 'Loading verified FAQs…' : `Showing ${faqs.length} verified FAQ entries`}
      </div>

      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {faqs.slice(0, 50).map((f) => {
          const isOpen = openId === f.id;
          return (
            <div key={f.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : f.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50"
              >
                <div>
                  <span className="inline-block rounded bg-[#F5F8FC] px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                    {f.product} · {f.category}
                  </span>
                  <h2 className="mt-1.5 text-sm font-semibold text-[#091B36]">{f.question}</h2>
                </div>
                <ChevronDown className={`mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 text-sm leading-relaxed text-slate-700">
                  <p>{f.answer}</p>
                  <a
                    href={f.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline"
                  >
                    Source: easyofficesoftware.com/faq <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
        {!loading && faqs.length === 0 && (
          <div className="p-8 text-center text-sm text-slate-500">
            No FAQs matched your search. Try asking <Link href="/ai-assistant" className="font-semibold text-[#2563EB] hover:underline">Electro AI</Link>.
          </div>
        )}
      </div>
      {faqs.length > 50 && (
        <p className="text-center text-xs text-slate-500">
          Showing top 50 of {faqs.length} matching FAQs. Refine your search query to filter further.
        </p>
      )}
    </div>
  );
}

