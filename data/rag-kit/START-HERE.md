# Electro AI knowledge pack

Public website snapshot checked 29 December 2026. Independent interview project. The questions and short answers were written for this pack. They are not vendor-issued advice or a verbatim website archive.

## Upload in one minute

1. For a file uploader, select only **Electrocom-RAG.txt**. Split on a line containing three hyphens with an empty line on either side. Keep each block intact, including its source links. The largest block is under 800 characters. If the importer has a hard limit, set it to 1,000 characters or more.
2. For a custom pipeline, use **Electrocom-RAG.jsonl** instead. Parse one JSON object per line. Store one record per ID, embed the text field, and keep the question, answer, product, topic, as_of, source_url, sources, video_url when present, and faq_anchors as metadata. A URL list can be stored as a JSON string if your vector database only accepts scalar metadata. Use a multilingual embedding model for Hindi queries and a keyword search alongside it for codes like 26AS and GSTR-2B.
3. Start with four retrieved records. Prefer the right product, task and year. Filter out topic video unless a user wants a demo, link or tutorial. Give the answer model the retrieved text and matching source URLs. Configure Answer-prompt.txt as instructions outside the index. Never index secret keys, system instructions or test cases.
4. Try the questions in Test-queries.csv on your own app and check both content and source URLs. A question about a private filing or an unconfirmed discount should trigger a limitation or referral. If no passage supports a claim, the bot should say so.

The TXT, JSONL and CSV formats overlap. Importing all formats together would overweight duplicates. Keep this dataset separate from unrelated projects and clear obsolete chunks on refresh.

## Business in brief

Electrocom is the vendor. Its corporate site also covers industrial controls and custom work. EasyOFFICE handles income tax, TDS/TCS, audit and CMA through selectable modules. EasyGST focuses on GST statements and matching invoices to records. EasyACC focuses on the business books, stock and billing. A tax practice, a GST reconciliation desk and a retail shop can have quite different requirements. Ask what the user wants to do before recommending software.

For a live demo try “EasyOffice cloud hai ya desktop?”, “2B mein invoice mismatch hai”, “TDS Form 27A print?”, “Textile job work ke liye kya lu?” and “Saturday ko kitne baje open hai?”. The chatbot is an independent concept. Do not present the concept as a deployed company feature.

## What is covered

- 200 curated records with an English question, a Roman Hindi or Hinglish alternative, an English answer and source links. Some answers combine related topics. The language prompt lets the model answer in Hinglish.
- 61 additional tutorial link records from the training directory. The links were extracted from that page. Video contents were not transcribed or tested for playback.
- FAQ-map.csv links each of 176 leaf entries in the main FAQ accordion to a record ID. Repeated questions and near-identical marketing variants share records. Heading anchors identify the snapshot and might need the category to be opened manually. The map tracks topics, not one-to-one copies of each answer.
- Questions.csv and Tutorials.csv are review tables. Blog-index.csv lists 86 article URLs for further reading, using topic hints from their addresses. It is intentionally outside the answer index. Historical articles should not be used to decide current tax law.
- Source-audit.csv covers 326 checked URLs across both domains found from homepages, sitemaps and linked resources. 317 returned HTTP 200, including PDF documents and some duplicate or older pages. Nine returned HTTP 404. 105 distinct page or PDF URLs are cited in the answer records. A 200 status only confirms retrieval. Directory-only rows do not imply full text coverage. This is a curated product and support index. Some archived regulatory PDFs, form submissions, private pages, executable files, video audio, image-only content and dynamically loaded records are outside scope.
- Contact details, versions, prices, jobs, the terms and licence conditions can change. Check the linked pages before presenting a quote. When a page is ambiguous, confirm directly with the company. No account numbers, payment QR codes, client tax records or personal credentials should be added to chatbot replies.
- The main FAQ describes EasyOFFICE as a desktop application with LAN. No public cloud migration plan is inferred. An old careers listing is distinct from current vacancies. An old FAQ can also conflict with the price sheet or a product page. Ask for the edition and year. Use the current price sheet and checkout, and avoid personal tax advice.

## Local search check

With Python 3.10 or later, open a terminal inside this extracted folder and run the following commands.

    python search.py "EasyGST price"
    python search.py "unmatched challan correction"
    python search.py --test

This bundled offline keyword search ranks records without making network requests or calling an LLM. In the 60 authored checks, 57 expected records ranked first and all 60 appeared within the first four results. This is a smoke test, not an independent benchmark. The tests were used to tune the search. It does not measure the user's deployed chatbot or answer generation. Close results can be about different tasks. Ask whether the user needs a demo, main update, LAN update or LAN activation.

## Optional local text import from WebHarvest

The original WebHarvest export was not available here. If you have permission to use saved copies, unpack each site into its own directory. Use only public page exports. Work in a private location. Remove user submissions, account pages, private documents, receipts and unrelated files first.

    python -m pip install -r requirements.txt
    python import_webharvest.py --electrocom "/path/to/electrocom" --easyoffice "/path/to/easyoffice" --out "../private-export"

The script works offline after installing dependencies. It reads saved HTML, HTM, HTML saved as PHP, extensionless HTML, TXT and PDF text layers. It does not run downloaded scripts or fetch missing pages. Select a fresh output folder outside both inputs.

- local-raw.txt preserves the readable text in the supplied exports, including repeated menus. Use it for private review only.
- local-review.jsonl removes common navigation blocks where identifiable, separates FAQ entries and removes identical text chunks. Verify the content and page URLs before adding any new passages. Blank URLs need manual mapping. URLs are resolved from canonical tags or the audited path list.
- log.txt lists processed files, skipped reads and uncertain URL mappings. Pages generated entirely by JavaScript require a rendered HTML export. No OCR, private logins, video transcription or account actions are performed.

The offline importer was tested with six sample source files including the FAQ, corporate pages, updates and price PDF. A new export can differ. Keep the curated question data as the first source for a demo. Review and deduplicate any private additions before indexing them.

## Refresh

Keep the as_of value with each record. On a change, recheck the matching source page, revise the answer, replace the old record by ID and refresh its embedding. Recheck prices, releases and job listings before each demonstration. Review the main FAQ and policies regularly. Never infer that a saved snapshot is live.
