# Implementation Plan — Electrocom Redesign & Electro AI Demo

## Architecture & Directory Layout
```text
Electrocom/
├── reference/                  # UNTOUCHED WebHarvest archives
│   ├── electrocom.in/
│   └── easyofficesoftware.com/
├── documentation/              # Research, audit, architecture, video, QA & interview docs
├── scripts/
│   ├── ingest-knowledge.mjs    # Repeatable HTML -> normalized JSON knowledge base pipeline
│   └── eval-rag.mjs            # 100+ test case RAG retrieval evaluation script
├── data/
│   ├── knowledge-base.json     # Generated verified chunks (with contentHash, sourceUrl, product)
│   ├── faqs.json               # Extracted deduplicated Q&A pairs
│   └── ingestion-report.json   # Real ingestion metrics
├── public/
│   ├── brand/                  # Original SVG logos (light, dark, mono, icon, wordmark, favicon)
│   └── videos/                 # Expected location for electrocom-overview.mp4 (interactive fallback built)
├── src/
│   ├── app/                    # Next.js App Router pages & API routes
│   │   ├── page.tsx            # Flagship landing page
│   │   ├── products/           # /products, /products/easyoffice, /products/easygst, /products/easyacc
│   │   ├── compare/            # Verified feature comparison table + recommendation assistant
│   │   ├── about/              # Company heritage, ISO 9001:2015, divisions
│   │   ├── resources/          # Downloads, versions, guides, video overview
│   │   ├── faq/                # Searchable, filterable FAQ with Ask AI integration
│   │   ├── contact/            # Demo-mode enquiry form with Zod validation
│   │   ├── ai-assistant/       # Full-screen Electro AI workspace
│   │   ├── reconcile/          # Interactive GST reconciliation prototype (paise-accurate)
│   │   └── api/
│   │       ├── chat/route.ts   # Hybrid RAG + LLM provider adapter + strict grounding + offline fallback
│   │       └── knowledge/route.ts # Local verified search API
│   ├── components/             # Reusable UI, BrandLogo, Header, Footer, InteractiveShowcase, FloatingAI, etc.
│   └── lib/
│       ├── products.ts         # Verified product catalog & comparison matrix
│       ├── rag/                # VectorMind-inspired chunker, BM25 + keyword + RRF + MMR retriever, adapter
│       └── reconcile.ts        # Deterministic GST reconciliation engine (integer paise)
```

## Execution Priorities
- **P0:** Audit docs, original brand identity SVGs, knowledge ingestion pipeline, Next.js design system & homepage, product pages, working Electro AI chatbot with citations & offline fallback, production build, interview docs.
- **P1:** Product comparison matrix, recommendation questionnaire, searchable FAQ, video walkthrough fallback, multilingual support (EN/HI/GU).
- **P2:** Deterministic GST Reconciliation prototype (composite keys, duplicate detection, CSV export), 100+ case RAG eval suite, visual QA.

## Key Engineering Decisions
1. **Zero Risk to Originals:** `reference/` and `VectorMind/` remain strictly read-only.
2. **Deterministic Offline Reliability:** Local JSON knowledge base + hybrid BM25/phrase/metadata scoring + RRF fusion ensures 100% live demo uptime even if LLM APIs are offline or unconfigured.
3. **LLM Grounding:** Server-side adapter supports `GEMINI_API_KEY` and `GROQ_API_KEY` with strict grounding system prompt and explicit fallback badge when running offline.
4. **No Fake Data Policy:** No fabricated pricing, testimonials, customer counts beyond site claims, or unverified features. Conceptual dashboards and GST invoices are explicitly labeled as illustrative.

