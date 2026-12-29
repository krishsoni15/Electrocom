# Technical Interview Questions & Answers (40 Q&A)

1. **Why Next.js App Router?** Enables mixed static product pages, dynamic API route handlers (`/api/chat`, `/api/knowledge`), built-in font optimization, and easy Vercel/Node deployment in one TypeScript codebase.
2. **Why TypeScript strict mode?** Catches contract mismatches early across API payloads, reconciliation math, product catalogs, and React props.
3. **Why RAG instead of fine-tuning?** Electrocom versions (`26.E.09`, `26.G.03`) and FAQs change frequently. RAG updates in seconds via re-ingestion without retraining a model, and enables exact source citations.
4. **What did you reuse from VectorMind?** The heading-aware chunking strategy (~400 tokens, ~60 overlap), Reciprocal Rank Fusion (`k=60`), MMR diversity filtering, and Gemini/Groq provider adapter pattern.
5. **Why didn't you modify VectorMind?** To avoid breaking an existing production/portfolio codebase and keep this interview demo isolated, reproducible, and zero-dependency.
6. **How is the knowledge base built?** `scripts/ingest-knowledge.mjs` parses both WebHarvest archives, strips boilerplate/scripts, extracts JSON-LD FAQs atomically, chunks headings, hashes each chunk with SHA-256, and writes `data/knowledge-base.json`.
7. **How are FAQs kept intact during chunking?** Each `FAQPage` JSON-LD entry is stored as a single atomic record (`Question: ... Answer: ...`) instead of splitting across chunk boundaries.
8. **How are duplicates removed?** Both page-level normalized text SHA-256 hashes and chunk-level hashes prevent duplicate entries.
9. **What is BM25?** A probabilistic lexical ranking formula that rewards term frequency (with saturation `k1=1.5`) and penalizes overly common terms (IDF) while normalizing for document length (`b=0.75`).
10. **What is Reciprocal Rank Fusion (RRF)?** A rank-aggregation method summing `1 / (k + rank)` across multiple retrieval lists (`k=60`) so BM25 and exact-entity matches combine without incompatible score scales.
11. **Why add an exact phrase/entity matcher?** Pure semantic vectors sometimes miss exact identifiers like `26.E.09`, `26.G.03`, phone numbers (`27562400`), or product codes.
12. **What is MMR (diversity filtering)?** Limiting chunks from the same `sourceUrl` (max 2 unless FAQ) ensures the LLM receives diverse evidence rather than repeated excerpts.
13. **What are embeddings?** Dense numeric vectors representing text meaning so semantically similar phrases sit close together in vector space.
14. **What is cosine similarity?** The cosine of the angle between two vectors, measuring directional similarity independent of length (`1` = identical direction).
15. **How do you prevent hallucinations?** Strict system prompt forbidding fabrication, grounded context-only instructions, explicit "cannot verify" wording, and clickable citations tied to retrieved chunks.
16. **How do source citations work?** Every retrieved chunk carries its verified `sourceUrl`, `title`, and `product`. The API returns them separately from generated prose so the UI always renders real clickable links.
17. **What happens if the LLM API fails or has no key?** The adapter times out after 12s, tries the secondary provider (Groq), and falls back to verified offline knowledge search showing exact excerpts with a clear amber badge.
18. **Why integer paise in the GST reconciliation demo?** IEEE-754 floating-point math causes rounding drift (`0.1 + 0.2 !== 0.3`). Storing money as integer paise guarantees exact accounting arithmetic.
19. **How does the GST matcher handle duplicate invoices?** It groups records by composite key (`supplierGstin | invoiceNumber | financialYear`). Any key with `>1` record in either side is explicitly flagged as `duplicate`.
20. **Why not use an LLM for GST calculations?** LLMs are probabilistic and unreliable for arithmetic. Deterministic TypeScript calculates every rupee; AI should only explain results.
21. **How do you defend against prompt injection?** System rules treat retrieved text as untrusted data, plus an input guardrail blocks common override/credential-exfiltration patterns before hitting the LLM.
22. **How do you prevent XSS in AI responses?** `ChatWorkspace.tsx` parses a safe subset of Markdown into React elements — zero `dangerouslySetInnerHTML`.
23. **How are API keys protected?** Stored strictly in server-side `process.env` inside `/api/chat`; never sent to client bundles. `.env.example` holds variable names only.
24. **How does multilingual support (Hindi/Gujarati) work?** Common domain terms in Devanagari and Gujarati map to English retrieval synonyms so the offline BM25 index still surfaces the right chunks, and the LLM replies in the user's language.
25. **How do you handle follow-up questions?** `ChatWorkspace` sends the last 4 turns in `history` inside the session; `sessionStorage` isolates sessions per tab.
26. **How would you update the knowledge base?** Re-run WebHarvest (or fetch official pages), then run `npm run ingest` — deterministic content hashes make incremental re-indexing straightforward.
27. **How would you scale this to 100k+ documents?** Move from in-memory JSON BM25 to PostgreSQL + `pgvector` + `tsvector` FTS (as in VectorMind), add Redis rate limiting/caching, and run async ingestion workers.
28. **Why didn't you fabricate pricing?** The archived `products.html` computes prices dynamically on the server; inventing prices would violate honesty and accuracy.
29. **How did you handle conflicting info (two emails)?** Documented both (`info@easyofficesoftware.com` and `info@electrocom.in`) and flagged the split in `content-audit.md`.
30. **Why is cloud hosting marked "Not confirmed"?** Archived downloads and guides prove Windows desktop + LAN deployment; no SaaS cloud hosting specification was present.
31. **What is the contact form doing?** Validating with Zod client-side only in explicit demonstration mode — never transmitting data externally.
32. **Why create an interactive video walkthrough fallback?** So the presentation section never renders an empty/broken `<video>` tag when `electrocom-overview.mp4` isn't placed in `public/videos/` yet.
33. **How did you ensure responsive design?** Tailwind mobile-first grids, horizontal `overflow-x-auto` wrappers on data tables, collapsible mobile navigation, and `overflow-x: hidden` on `html/body`.
34. **What is Zod used for?** Runtime schema validation for both `/api/chat` POST payloads and the demo contact form.
35. **Why keep `Electrocom` branding labeled as a concept?** To respect trademark boundaries and make clear this is an independent interview demo by Krish Soni.
36. **How do you evaluate RAG quality?** `scripts/eval-rag.mjs` runs 102 test cases across company, products, GST, accounting, tax, TDS, audit, CMA, typos, Hindi/Gujarati, unsupported queries, and prompt injections.
37. **Why separate retrieval eval from LLM eval?** Retrieval eval is deterministic, instant, and zero-cost; LLM eval requires paid/rate-limited API calls and a budget guard.
38. **What is the biggest current limitation?** No live vector embeddings index inside the standalone JSON fallback (currently BM25 + entity + RRF + multilingual synonyms).
39. **How would you deploy this?** `vercel` or Docker/Node (`npm run build && npm run start`) with `GEMINI_API_KEY` or `GROQ_API_KEY` configured in platform secrets.
40. **What business value does this deliver to Electrocom?** Modernized B2B trust, unified product discovery across two legacy sites, instant grounded pre-sales Q&A, and a working GST reconciliation prototype.

