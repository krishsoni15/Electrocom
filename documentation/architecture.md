# Architecture Documentation

## 1. High-Level System Architecture
```text
Browser (Next.js App Router, React 19, Tailwind CSS v4)
  ├── Marketing & Product Pages (/, /products/[slug], /compare, /about, /resources, /faq, /contact)
  ├── Interactive GST Reconciliation Lab (/reconcile — client-side integer paise engine)
  └── Electro AI Assistant (/ai-assistant + FloatingAI)
          │ POST /api/chat (Zod-validated)
          ▼
Next.js Route Handler (src/app/api/chat/route.ts)
  ├── Hybrid Retriever (src/lib/rag/retriever.ts)
  │     ├── BM25 Lexical Index (k1=1.5, b=0.75) + FAQ/Product Boosts
  │     ├── Exact Phrase & Entity Matcher (versions, phones, products)
  │     ├── Multilingual Synonym Expansion (Hindi / Gujarati -> English)
  │     └── Reciprocal Rank Fusion (RRF, k=60) + Source Diversity Cap
  └── Provider Adapter (src/lib/rag/adapter.ts)
        ├── Prompt Injection Guardrail
        ├── Gemini API (GEMINI_API_KEY, optional, 12s timeout)
        ├── Groq API (GROQ_API_KEY, optional, 12s timeout)
        └── Offline Verified Knowledge Fallback (zero downtime)
```

## 2. Offline Ingestion Pipeline (`scripts/ingest-knowledge.mjs`)
- Reads untouched HTML archives from `reference/electrocom.in/` and `reference/easyofficesoftware.com/`.
- Strips `<script>`, `<style>`, `<noscript>`, `<svg>`, `<iframe>`, `<nav>`, `<header>`, `<footer>`, `<form>`, `<button>`.
- Extracts atomic FAQs safely from `application/ld+json` `FAQPage` blocks using `JSON.parse`.
- Chunks body content using VectorMind-inspired heading-aware chunking (`~420` tokens, `~60` overlap).
- Outputs deterministic SHA-256 hashed records to `data/knowledge-base.json`, `data/faqs.json`, and `data/ingestion-report.json`.

## 3. Code Reused vs Newly Written
- **Reused concepts from VectorMind:** Heading-aware recursive chunking (`lib/chunker.ts`), Reciprocal Rank Fusion `k=60` and MMR diversity filtering (`lib/retrieval.ts`), Gemini/Groq provider registry (`lib/providers.ts`).
- **Newly built for this demo:** Safe HTML/JSON-LD ingestion script, standalone BM25 + entity hybrid retriever over JSON, strict grounding adapter with offline fallback, EC monogram brand identity, Next.js 15 App Router UI, deterministic integer-paise GST reconciliation prototype, and 102-case evaluation suite.

## 4. Security & Privacy
- API keys live only in server-side environment variables; `.env.example` holds names only.
- Archived HTML is treated strictly as untrusted text (zero JS execution).
- Safe React markdown rendering (zero `dangerouslySetInnerHTML`).
- Contact form operates strictly in client-side demo mode.

