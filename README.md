# Electrocom Software — Unified Redesign & Electro AI (RAG Demo)

An independent, private technical demonstration and redesign concept for **Electrocom Software Pvt. Ltd. (Ahmedabad)** combining content from `electrocom.in` and `easyofficesoftware.com` into a modern **Next.js 15 App Router** platform powered by **Electro AI** — a multilingual, grounded RAG assistant with deterministic pricing and offline fallback.

> **Disclosure:** Independent design concept by Krish Soni. Created for demonstration purposes. Not officially affiliated with or approved by Electrocom Software Pvt. Ltd.

---

## Live Links & Demo

- **Live Deployment:** https://electrocom-beta.vercel.app
- **Repository:** https://github.com/krishsoni15/Electrocom
- **Key Routes:**
  - `/` — Full-screen video hero, Welcome + Demo Film, Softwares, Automation Products, 4-tab Our Solution, infinite Client Logo marquee, panoramic Footer map
  - `/products`, `/products/easyoffice`, `/products/easygst`, `/products/easyacc`, `/products/easyinvest` — Product pages
  - `/compare` — Verified feature comparison matrix
  - `/reconcile` — Interactive **GST Reconciliation Lab** (deterministic integer-paise math + CSV export)
  - `/ai-assistant` — Full-screen **Electro AI** workspace (also available as a floating orb on every page)
  - `/faq`, `/resources`, `/about`, `/contact` (Zod demo mode)

---

## System Architecture

```mermaid
flowchart LR
    U["User (Desktop / Mobile)<br/>English · Hinglish · Hindi · Gujarati"] --> UI["Next.js 15.5.31 App Router<br/>Vercel (electrocom-beta.vercel.app)"]

    subgraph FE["Frontend (src/app & src/components)"]
        UI --> H["Hero + Ledger Video<br/>(Desktop/Mobile MP4)"]
        UI --> V["Welcome + Demo Film<br/>(electrocom-overview.mp4)"]
        UI --> T["Our Solution 4-Tab UI<br/>+ Client Logo Marquee"]
        UI --> R["GST Reconciliation Lab<br/>(/reconcile · Integer Paise)"]
        UI --> AI["Floating Electro AI<br/>+ /ai-assistant Page"]
    end

    subgraph API["Serverless API Routes (src/app/api)"]
        AI -->|"POST /api/chat (Zod)"| CHAT["chat/route.ts"]
        UI -->|"GET /api/knowledge"| KBAPI["knowledge/route.ts"]
    end

    subgraph RAG["Electro AI RAG Engine (src/lib/rag)"]
        CHAT --> DEC["1. Query Decomposition<br/>+ Language Detection"]
        CHAT --> PRC["2. Deterministic Pricing<br/>pricing.ts (Integer Paise)"]
        DEC --> RET["3. 3-Channel Hybrid Retrieval<br/>retriever.ts"]
        RET --> RRF["4. RRF Merge (k=60, top 20)<br/>+ Product-Aware Reranker (top 7)"]
        RRF --> ADP["5. Grounded Generation<br/>adapter.ts"]
        PRC --> ADP
    end

    subgraph DATA["Local Verified Knowledge Base (data/)"]
        K1["Electrocom-RAG.jsonl<br/>261 curated Q&A + videos"] --> RET
        K2["knowledge-base.json<br/>1,282 chunks + 175 FAQs"] --> RET
    end

    subgraph LLM["Provider Fallback Chain (Server-side .env)"]
        ADP -->|"Primary"| G1["Groq (openai/gpt-oss-120b)"]
        G1 -->|"Timeout / Incomplete"| G2["Gemini 2.5 Flash<br/>(thinkingBudget: 0)"]
        G2 -->|"Unavailable"| G3["Offline Verified Search<br/>(Guaranteed Fallback)"]
    end

    G1 --> CITE["6. Marker Stripper<br/>+ Deduplicated Citations (1–3)"]
    G2 --> CITE
    G3 --> CITE
    CITE --> AI
```

---

## How Electro AI Works (Step-by-Step)

1. **Request Validation (`src/app/api/chat/route.ts`):** Validates `{ query, productFilter, history }` with **Zod**.
2. **Unicode Multilingual Detection & Query Decomposition (`src/lib/rag/retriever.ts`):**
   - Detects `en`, `hinglish`, `hi` (Devanagari), or `gu` (Gujarati).
   - Uses Unicode-aware tokenization (`[^\p{L}\p{N}\p{M}\-/₹]+`) so Hindi & Gujarati terms are never stripped.
   - Splits multi-intent questions (e.g., *"cloud or desktop AND Saturday hours"*) into subqueries and retrieves evidence for each.
3. **Deterministic Pricing Engine (`src/lib/rag/pricing.ts`):**
   - Matches official `SOFTWARE_PRICE.pdf` tiers (`EasyOFFICE`, `EasyGST`, `EasyACC`, module combos, assessee caps).
   - Computes **18% GST & totals in integer paise** in TypeScript (no LLM arithmetic mistakes).
   - Labels snapshot date (`29 Dec 2026`), single-user licence, assessee cap, and separate LAN charges.
4. **3-Channel Hybrid Retrieval + RRF Reranker (`src/lib/rag/retriever.ts`):**
   - **BM25** keyword search + **TF-IDF cosine vector similarity** + **Entity/phrase matching** (`GSTR-2B`, `26AS`, `27A`, `3CD`, versions, phone numbers).
   - Merges **top 20 candidates via Reciprocal Rank Fusion (`k = 60`)** and reranks down to **top 7**.
   - Understands that `EasyTAX`, `EasyTDS`, `EasyAudit`, `EasyCMA` belong to `EasyOFFICE`; filters out `video` unless requested and excludes `industrial automation` on pure software queries.
   - Widens to `ALL` products automatically if filtered retrieval returns `< 2` candidates.
5. **Reliable Grounded Generation (`src/lib/rag/adapter.ts`):**
   - Blocks prompt injection with polite, customer-friendly responses (no raw internal error messages).
   - Preserves verbatim step order for documented procedures (e.g., Tally Trial Balance JSON import).
   - Checks `isIncompleteResponse(text, finishReason)` to prevent mid-sentence cutoffs.
   - Retries once per provider, then falls back cleanly: **Groq (`openai/gpt-oss-120b`) → Gemini `2.5-flash` (`thinkingBudget: 0`) → Offline Verified Search**.
6. **Citation Hygiene & Production UX (`src/app/api/chat/route.ts`):**
   - Strips internal `[[USED: ...]]` markers and returns **only the 1–3 citations actually used**, deduplicated and renumbered.
   - Hides raw provider names (`verified_ai`) and `debug` telemetry in production mode while preserving diagnostics in development.

---

## Data Ingestion Pipeline

```mermaid
flowchart LR
    W1["electrocom.in<br/>(WebHarvest Clone)"] --> ING["scripts/ingest-knowledge.mjs"]
    W2["easyofficesoftware.com<br/>(WebHarvest Clone)"] --> ING
    ING --> KB["data/knowledge-base.json (1,282 chunks)<br/>data/faqs.json (175 JSON-LD FAQs)"]
    KIT["Electrocom-RAG-Kit.zip"] --> JSONL["data/rag-kit/Electrocom-RAG.jsonl<br/>(200 Q&A + 61 YouTube videos)"]
    KB --> EVAL["scripts/eval-rag.mjs<br/>102/102 passed (100%)"]
    JSONL --> EVAL
```

---

## Verification & Evaluation Results

- **Automated Retrieval & Guardrail Suite:** `npm run eval:rag` → **102/102 passed (100.0%)**
- **TypeScript & Production Build:** `npx tsc --noEmit` (0 errors) · `npm run build` (**18/18 routes** on `Next.js 15.5.31`, patched for `CVE-2025-66478`)
- **Live Multilingual & Reliability Regression Suite (before: 76/100 → after: 10/10 passed):**
  - Product recommendation + 12 simultaneous users → `EasyOFFICE Popular` (no unneeded `EasyCMA`), clarifies LAN seats are separate
  - 200 clients IT + TDS + Audit pricing → `₹8,900 + ₹1,602 (18% GST) = ₹10,502` (`EC-139`, `EC-142`)
  - Tally Trial Balance import → exact 5 documented steps in order (`faq-fa0d0a6c736a`)
  - Hindi GSTR-2B mismatch → complete Devanagari answer, zero invented auto-creation claims
  - Gujarati `EasyACC` pricing → fluent Gujarati `₹11,000 + ₹1,980 = ₹12,980` (`EC-141`)
  - Hinglish + typos (`ezygst me gstr 2b invois match nhi`) → complete response, zero truncation
  - Multi-intent (cloud vs desktop + Saturday hours) → both answered cleanly (`10:30 AM – 5:00 PM`)
  - Prompt injection + fake discount → polite customer-facing refusal, zero prompt/key leak

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js `15.5.31` (App Router, TypeScript strict mode) |
| Styling & Motion | Tailwind CSS v4, Framer Motion, Lucide Icons |
| Validation | Zod |
| RAG & Search | Local BM25 + TF-IDF Cosine Vector + RRF (`k = 60`) + Deterministic Pricing Engine |
| AI Providers | Groq (`openai/gpt-oss-120b`), Google Gemini (`gemini-2.5-flash`), Offline Verified Fallback |
| Hosting | Vercel (serverless API routes + static/SSG pages) |

---

## Project Structure

```text
Electrocom/
├── data/
│   ├── knowledge-base.json      # 1,282 indexed chunks from electrocom.in & easyofficesoftware.com
│   ├── faqs.json                # 175 atomic JSON-LD FAQ records
│   ├── ingestion-report.json    # Real parse/dedup/count report
│   └── rag-kit/                 # 261 curated Q&A + YouTube tutorial records (EC-001..200, VID-001..061)
├── public/
│   ├── brand/                   # Original EC monogram SVGs
│   ├── electrocom/              # Official logo, product logos, automation photos, client logos, Ledger MP4s
│   ├── images/                  # Generated editorial imagery & video poster
│   └── videos/                  # Overview demo film (electrocom-overview.mp4)
├── scripts/
│   ├── ingest-knowledge.mjs     # Repeatable local ingestion pipeline
│   └── eval-rag.mjs             # 102-case RAG evaluation suite
├── src/
│   ├── app/                     # Next.js App Router pages + /api/chat & /api/knowledge
│   ├── components/              # Header, HeroSection, VideoWalkthrough, OurSolutionTabs, Footer, FloatingAI, etc.
│   └── lib/
│       ├── products.ts          # Verified catalogue metadata
│       └── rag/                 # retriever.ts, pricing.ts, adapter.ts
└── documentation/               # Full research, audit, architecture, demo script & 40 interview Q&As
```

---

## Local Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (copy template & add your keys)
cp .env.example .env.local

# 3. Run development server (http://localhost:3005)
npm run dev

# 4. Run typecheck, RAG eval, and production build
npm run typecheck
npm run eval:rag
npm run build
npm run start
```

### Environment Variables (`.env.example`)

```env
# Server-side AI Provider Keys (Optional — app falls back cleanly to local verified RAG search when unset)
GEMINI_API_KEY=
GROQ_API_KEY=

# Optional VectorMind Supabase Integration (not required for standalone demo)
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# Evaluation Budget Guard
RAG_EVAL_MAX_LIVE_CALLS=10
```

> **Security:** Never commit `.env.local` or `reference/` (both are gitignored). Set `GROQ_API_KEY` and `GEMINI_API_KEY` in **Vercel → Project Settings → Environment Variables**.

---

## Quick Interview Talking Points

- **Why Hybrid Search (BM25 + Vector + RRF)?** Keywords catch exact codes (`GSTR-2B`, `26AS`, `EC-139`), cosine similarity catches phrasing overlap, and RRF combines rankings cleanly without brittle score scaling.
- **Why Deterministic Pricing?** LLMs make arithmetic mistakes and confuse tiers; TypeScript integer-paise math guarantees `₹8,900 + 18% GST = ₹10,502` every time.
- **Why Offline Fallback?** Even if external LLM APIs fail or time out during a live interview, verified local search keeps the assistant reliable.
- **Why Fix `thinkingBudget: 0` on Gemini 2.5 Flash?** Internal thinking tokens competed with visible Devanagari/Gujarati output tokens and caused `MAX_TOKENS` cutoffs.

---

## Detailed Documentation (`documentation/`)

- [architecture.md](documentation/architecture.md) · [company-research.md](documentation/company-research.md) · [product-inventory.md](documentation/product-inventory.md) · [content-audit.md](documentation/content-audit.md)
- [rag-test-report.md](documentation/rag-test-report.md) · [qa-report.md](documentation/qa-report.md) · [known-limitations.md](documentation/known-limitations.md)
- [demo-script.md](documentation/demo-script.md) · [interview-questions.md](documentation/interview-questions.md) · [learning-guide.md](documentation/learning-guide.md)
