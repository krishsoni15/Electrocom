# Learning Guide — Codebase Walkthrough

- **`scripts/ingest-knowledge.mjs`**: Reads `reference/` HTML safely, strips boilerplate, parses `FAQPage` JSON-LD, chunks by headings, and writes `data/knowledge-base.json`, `data/faqs.json`, and `data/ingestion-report.json`.
- **`src/lib/products.ts`**: Single source of truth for verified company info, product specs, bundled modules, and the comparison matrix.
- **`src/lib/rag/retriever.ts`**: Loads the JSON knowledge base once, precomputes BM25 TF/IDF stats, runs exact phrase/entity matching + multilingual synonym expansion, fuses lists with Reciprocal Rank Fusion (`k=60`), and limits duplicate URLs.
- **`src/lib/rag/adapter.ts`**: Enforces the strict grounding system prompt, blocks prompt injections, tries Gemini then Groq with 12s timeouts, and gracefully falls back to verified local excerpts.
- **`src/lib/reconcile.ts`**: Deterministic integer-paise GST matching using composite keys (`GSTIN | Invoice# | FY`) with explicit duplicate detection.
- **`src/components/ChatWorkspace.tsx`**: Full chat UI with product filter, safe React markdown renderer, clickable citations, copy/retry/clear/stop controls, and session history.

