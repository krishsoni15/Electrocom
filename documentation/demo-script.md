# Live Interview Demo Script

## 30-Second Intro
"I built an independent redesign and AI engineering prototype for Electrocom Software Pvt. Ltd. First I archived both `electrocom.in` and `easyofficesoftware.com` with my WebHarvest crawler, audited 93 pages and 175 official FAQs, unified them under a modern EC brand concept, and built **Electro AI** — a grounded RAG assistant inspired by my VectorMind architecture that stays 100% reliable even offline — plus a deterministic integer-paise GST reconciliation prototype."

## 2-Minute Live Demo Flow
1. **Homepage (`/`)**: Show the redesigned EC geometric logo, crisp enterprise hierarchy, verified version badges (`26.E.09`, `26.G.03`), and interactive 4-tab product showcase.
2. **Product Pages (`/products/easyoffice` & `/compare`)**: Point out standalone products vs bundled modules (`EasyTAX`, `EasyTDS`, `EasyAudit`, `EasyCMA`) and honest `"Not confirmed"` labels for cloud/pricing.
3. **Electro AI (`/ai-assistant`)**: Ask:
   - `"What is the difference between EasyGST and EasyACC?"`
   - `"Does EasyOFFICE work on the cloud?"`
   - `"What is the latest version of EasyGST?"`
   - `"जीएसटी रिटर्न फाइलिंग सॉफ्टवेयर कौन सा है?"` (Hindi test)
   Highlight clickable source citations and the offline verified fallback badge.
4. **GST Reconciliation Lab (`/reconcile`)**: Show matched, mismatched, missing, and duplicate-key invoices calculated with integer paise, then click **Export CSV**.

## Backup Plan (If Wi-Fi Drops)
- Everything runs locally on `http://localhost:3005`.
- Electro AI automatically falls back to the local `data/knowledge-base.json` BM25 + RRF engine.
- GST Reconciliation Lab, Product Finder, and FAQ Search are 100% local.

