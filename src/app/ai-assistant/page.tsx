import React from 'react';
import { ChatWorkspace } from '@/components/ChatWorkspace';

export default function AIAssistantPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-5 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Hybrid RAG Assistant</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#091B36]">Electro AI Workspace</h1>
        <p className="mt-1.5 text-sm text-[#475467]">
          Powered by BM25 + entity/phrase hybrid retrieval fused via Reciprocal Rank Fusion (RRF, inspired by VectorMind) across 1,281 verified chunks and 175 official FAQs. Falls back gracefully offline.
        </p>
      </div>
      <ChatWorkspace />
    </div>
  );
}

