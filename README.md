# Electrocom Software — Redesign Concept & Electro AI Demo

> **Independent design concept by Krish Soni.** Created strictly for private technical interview demonstration purposes. Not affiliated with or officially approved by Electrocom Software Pvt. Ltd.

## Quick Start
```bash
npm install
npm run ingest     # Rebuilds data/knowledge-base.json & data/faqs.json from reference/
npm run eval:rag   # Runs 102-case retrieval & guardrail evaluation
npm run typecheck  # Strict TypeScript check
npm run build      # Production build
npm run start      # Serves on http://localhost:3005
```

## Environment Variables
Copy `.env.example` to `.env.local` if you want live LLM generation:
- `GEMINI_API_KEY` (optional — falls back to Groq or offline verified knowledge search)
- `GROQ_API_KEY` (optional — secondary provider)

## Key Routes
- `/` — Redesigned corporate homepage, product showcase, video walkthrough & recommendation finder
- `/products`, `/products/easyoffice`, `/products/easygst`, `/products/easyacc`, `/products/easyinvest`
- `/compare` — Verified feature matrix + deterministic recommendation wizard
- `/reconcile` — Interactive GST reconciliation prototype (integer paise math + CSV export)
- `/ai-assistant` — Full-screen Electro AI grounded RAG assistant
- `/faq` — Searchable & filterable archive of 175 verified FAQs
- `/resources` — Verified archived release versions & guides
- `/about`, `/contact` (demo mode)

## Documentation
All research, audit, architecture, video, QA, and interview prep docs live in `documentation/`.
Original WebHarvest archives remain untouched in `reference/`.

