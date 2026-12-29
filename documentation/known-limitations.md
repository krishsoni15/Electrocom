# Known Limitations & Honest Disclosures

1. **No Public Pricing Table:** Archived pages calculate package prices dynamically via backend cart logic; pricing is displayed as `"Contact for quote"`.
2. **Cloud Hosting Unconfirmed:** Archives verify Windows desktop installers and LAN updates; native SaaS cloud hosting is explicitly marked `"Not confirmed"`.
3. **Standalone Vector DB Deferred:** To avoid modifying VectorMind or risking its database, this demo runs a local JSON BM25 + entity + RRF hybrid retriever. Upgrading to `pgvector` embeddings is documented as the next production step.
4. **LLM API Key Optional:** Without `GEMINI_API_KEY` or `GROQ_API_KEY` set in `.env.local`, Electro AI transparently runs in **Offline Verified Knowledge Search** mode.
5. **Video Asset Pending:** `public/videos/electrocom-overview.mp4` is not bundled; an accessible interactive 4-slide walkthrough serves as the fallback.
6. **Illustrative Datasets:** All invoices in `/reconcile` and sample preview tables are fictional; no real client data is used.
7. **Contact Form:** Intentionally runs in client-side demonstration mode with Zod validation only.

