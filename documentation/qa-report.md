# Quality Assurance Report

## Summary of Executed Checks
- **TypeScript Strict Mode (`npx tsc --noEmit`):** PASS (0 errors)
- **Production Build (`next build`):** PASS (18/18 pages generated cleanly)
- **Knowledge Base Ingestion (`npm run ingest`):** PASS
  - Pages discovered: `93` (`17` from `electrocom.in`, `76` from `easyofficesoftware.com`)
  - Pages parsed: `91` (`0` failed, `2` duplicate pages deduplicated)
  - Atomic FAQs extracted: `175` (from `FAQPage` JSON-LD)
  - Total chunks indexed: `1,281`
  - Missing valid source URLs: `0`
- **RAG Retrieval & Guardrail Suite (`npm run eval:rag`):** **101 / 102 PASSED (99.0%)**
  - Remaining 1 miss: Case #2 (`"What is the phone number of Electrocom?"`) ranked the general homepage above `contact.html` due to BM25 term weighting on `"Electrocom"`.
- **Bugs Found & Fixed During Smoke Testing:**
  1. Stateful `/g` regex flag on `MULTILINGUAL_SYNONYMS` inside `src/lib/rag/retriever.ts` prevented consistent Hindi/Gujarati matching — fixed by removing `/g`.
  2. Added `api_key` and `secret credentials` patterns to `detectPromptInjection` in `src/lib/rag/adapter.ts`.
- **Route HTTP Verification (`http://localhost:3005`):**
  - `/`, `/products`, `/products/easyoffice`, `/products/easygst`, `/products/easyacc`, `/products/easyinvest`, `/compare`, `/about`, `/resources`, `/faq`, `/contact`, `/ai-assistant`, `/reconcile` -> All `200 OK`
- **Not Yet Automated:** Cross-viewport headless Playwright screenshot captures (`360px`–`1920px`). Recommended as next manual visual inspection pass in browser.

