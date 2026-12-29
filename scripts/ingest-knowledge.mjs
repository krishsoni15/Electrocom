import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const REF_DIR = path.join(ROOT, 'reference');
const DATA_DIR = path.join(ROOT, 'data');

const SOURCES = [
  {
    name: 'electrocom.in',
    baseUrl: 'https://www.electrocom.in',
    dir: path.join(REF_DIR, 'electrocom.in'),
    skipSubpaths: ['bootstrap_css', 'maps', 'embed', 'rmkt', 'getSubProductHome'],
  },
  {
    name: 'easyofficesoftware.com',
    baseUrl: 'https://www.easyofficesoftware.com',
    dir: path.join(REF_DIR, 'easyofficesoftware.com'),
    skipSubpaths: ['embed', 'maps', 'rmkt', 'assets_front', 'getSubProductHome', 'user_login', 'get_filtered_packages'],
  },
];

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&ndash;|&mdash;/gi, '-')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function stripBoilerplate(html) {
  let s = html;
  // Remove comments and dangerous/non-content tags completely
  s = s.replace(/<!--[\s\S]*?-->/g, ' ');
  for (const tag of ['script', 'style', 'noscript', 'svg', 'iframe', 'header', 'footer', 'nav', 'form', 'button']) {
    s = s.replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, 'gi'), ' ');
  }
  return s;
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!m) return '';
  return decodeEntities(m[1]).replace(/\s+/g, ' ').trim();
}

function htmlToStructuredText(html) {
  const cleaned = stripBoilerplate(html);
  // Preserve headings as markdown-style markers for heading-aware chunking
  let s = cleaned
    .replace(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, lvl, inner) => {
      const txt = decodeEntities(inner.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
      return txt ? `\n\n${'#'.repeat(Number(lvl))} ${txt}\n\n` : '\n\n';
    })
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<(p|div|section|article|tr|br|hr)\b[^>]*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|article|tr|td|th)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');

  s = decodeEntities(s);

  const boilerplatePhrases = [
    /ALL IN ONE SOFTWARE FOR TAXATION NEEDS/i,
    /Trusted by 10,000\+ Tax Professionals Across India/i,
    /Get a FREE Demo of EasyOFFICE/i,
    /Chat with us on whatsApp/i,
    /By submitting, you agree to our Terms and Privacy Policy/i,
    /Select Profession/i,
    /Talk To Expert/i,
    /Hello, how can we help you\?/i,
    /079-27562400 \| 079-35014600/i,
    /\+91 79 2756 2400\+91 79 3501 4600/i,
    /^Send Enquiry$/i,
    /^YouTube$/i,
    /^Previous$/i,
    /^Next$/i,
    /^Read More$/i,
    /^Download Demo$/i,
    /^Feedback$/i,
    /^Enquiry$/i,
  ];

  const lines = s
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .filter((l) => l.length > 2)
    .filter((l) => !boilerplatePhrases.some((re) => re.test(l)));

  // Remove consecutive duplicate lines
  const deduped = [];
  for (const l of lines) {
    if (deduped[deduped.length - 1] !== l) {
      deduped.push(l);
    }
  }
  return deduped.join('\n').trim();
}

function classifyProduct(relPath, title, content) {
  const haystack = `${relPath} ${title}`.toLowerCase();
  if (haystack.includes('easygst') || haystack.includes('gst-filing') || haystack.includes('gstr')) return 'EasyGST';
  if (haystack.includes('easyacc') || haystack.includes('accounting-software')) return 'EasyACC';
  if (haystack.includes('easytax') || haystack.includes('income-tax-software') || haystack.includes('income-tax-act')) return 'EasyTAX';
  if (haystack.includes('easytds') || haystack.includes('tds-filing')) return 'EasyTDS';
  if (haystack.includes('easyaudit') || haystack.includes('auditsoftware') || haystack.includes('audit-software')) return 'EasyAudit';
  if (haystack.includes('easycma') || haystack.includes('cmasoftware')) return 'EasyCMA';
  if (haystack.includes('easyinvest')) return 'EasyINVEST';
  if (haystack.includes('easyvat')) return 'EasyVAT (Legacy)';
  if (haystack.includes('easyoffice')) return 'EasyOFFICE';
  if (content.toLowerCase().includes('easygst') && !content.toLowerCase().includes('easyoffice')) return 'EasyGST';
  if (content.toLowerCase().includes('easyacc') && !content.toLowerCase().includes('easyoffice')) return 'EasyACC';
  return 'Company';
}

function classifyCategory(relPath) {
  const p = relPath.toLowerCase();
  if (p.includes('faq')) return 'faq';
  if (p.includes('blog/')) return 'blog';
  if (p.includes('download') || p.includes('product_update')) return 'downloads';
  if (p.includes('activation') || p.includes('lanpurchase') || p.includes('renewable')) return 'guide';
  if (p.includes('contact') || p.includes('dealer') || p.includes('bank_details')) return 'support';
  if (p.includes('about') || p.includes('career') || p.includes('privacy')) return 'company';
  if (
    p.includes('easyoffice') ||
    p.includes('easygst') ||
    p.includes('gst-filing') ||
    p.includes('easyacc') ||
    p.includes('income-tax-software') ||
    p.includes('tds-filing') ||
    p.includes('auditsoftware') ||
    p.includes('cmasoftware') ||
    p.includes('easyinvest') ||
    p.includes('products')
  ) {
    return 'product';
  }
  return 'general';
}

function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

function estimateTokens(str) {
  return Math.ceil(str.length / 4);
}

// VectorMind-inspired heading-aware recursive chunker (target 420 tokens, overlap 60 tokens)
function chunkDocument(text, targetTokens = 420, overlapTokens = 60) {
  const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0);
  const chunks = [];
  let current = '';
  let currentSection = 'Overview';
  let chunkSection = 'Overview';

  for (const rawPara of paragraphs) {
    const para = rawPara.trim();
    const headingMatch = para.match(/^#{1,4}\s+(.+)/);
    if (headingMatch) {
      currentSection = headingMatch[1].trim().slice(0, 120);
      if (estimateTokens(current) > 120) {
        chunks.push({ content: current.trim(), section: chunkSection });
        current = '';
      }
      chunkSection = currentSection;
    }

    const next = current ? `${current}\n${para}` : para;
    if (estimateTokens(next) > targetTokens && current.length > 0) {
      chunks.push({ content: current.trim(), section: chunkSection });
      // Overlap tail sentences/words (~overlapTokens)
      const tailChars = overlapTokens * 4;
      const overlap = current.length > tailChars ? current.slice(-tailChars).replace(/^\S*\s/, '') : '';
      current = overlap ? `${overlap}\n${para}` : para;
      chunkSection = currentSection;
    } else {
      if (!current) chunkSection = currentSection;
      current = next;
    }
  }

  if (current.trim().length > 40) {
    chunks.push({ content: current.trim(), section: chunkSection });
  }
  return chunks;
}

// Extract clean Q&A pairs from faq.html JSON-LD schema (safe JSON.parse, zero JS execution)
function extractFaqs(html, sourceUrl) {
  const faqs = [];
  const seenQuestions = new Set();

  const jsonLdMatches = html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const m of jsonLdMatches) {
    try {
      const parsed = JSON.parse(m[1].trim());
      const entities = parsed['@type'] === 'FAQPage' && Array.isArray(parsed.mainEntity)
        ? parsed.mainEntity
        : Array.isArray(parsed['@graph'])
          ? parsed['@graph'].flatMap((g) => (g['@type'] === 'FAQPage' && Array.isArray(g.mainEntity) ? g.mainEntity : []))
          : [];

      for (const item of entities) {
        const rawQ = decodeEntities(String(item.name || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
        const rawA = decodeEntities(String(item.acceptedAnswer?.text || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
        if (!rawQ || !rawA || rawA.length < 15) continue;

        const normQ = rawQ.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        if (seenQuestions.has(normQ)) continue;
        seenQuestions.add(normQ);

        const combined = `${rawQ} ${rawA}`.toLowerCase();
        let product = 'EasyOFFICE';
        let category = 'Income Tax';
        if (combined.includes('easygst') || combined.includes('gstr')) {
          product = 'EasyGST';
          category = 'GST Filing';
        } else if (combined.includes('easyacc') || combined.includes('inventory') || combined.includes('invoicing')) {
          product = 'EasyACC';
          category = 'Accounting & Inventory';
        } else if (combined.includes('easytds') || combined.includes('tds') || combined.includes('26q') || combined.includes('24q')) {
          product = 'EasyTDS';
          category = 'TDS & TCS';
        } else if (combined.includes('easyaudit') || combined.includes('balance sheet') || combined.includes('audit report')) {
          product = 'EasyAudit';
          category = 'Audit';
        } else if (combined.includes('easycma') || combined.includes('cma data') || combined.includes('mpbf')) {
          product = 'EasyCMA';
          category = 'CMA Data';
        } else if (combined.includes('easytax') || combined.includes('itr') || combined.includes('income tax')) {
          product = 'EasyTAX';
          category = 'Income Tax';
        } else if (combined.includes('support') || combined.includes('license') || combined.includes('demo') || combined.includes('install')) {
          category = 'Support & Licensing';
        }

        const contentHash = sha256(`${normQ}|${rawA}`);
        faqs.push({
          id: `faq-${contentHash.slice(0, 12)}`,
          question: rawQ,
          answer: rawA.slice(0, 1800),
          category,
          product,
          sourceUrl,
          contentHash,
        });
      }
    } catch {
      // Skip malformed JSON-LD safely
    }
  }
  return faqs;
}

function walkHtmlFiles(dir, skipSubpaths, out = []) {
  if (!fs.existsSync(dir)) return out;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipSubpaths.some((s) => full.includes(`/${s}`) || entry.name === s)) continue;
      walkHtmlFiles(full, skipSubpaths, out);
    } else if (entry.isFile() && /\.(html|htm)$/i.test(entry.name)) {
      if (skipSubpaths.some((s) => full.includes(`/${s}`))) continue;
      out.push(full);
    }
  }
  return out;
}

function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const report = {
    generatedAt: new Date().toISOString(),
    pagesDiscovered: 0,
    pagesParsed: 0,
    failedPages: 0,
    duplicatePages: 0,
    faqsExtracted: 0,
    totalChunks: 0,
    documentsWithoutValidSourceUrl: 0,
    productsIndexed: {},
    categoriesIndexed: {},
    sources: {},
  };

  const seenContentHashes = new Set();
  const records = [];
  let faqs = [];

  for (const src of SOURCES) {
    const files = walkHtmlFiles(src.dir, src.skipSubpaths);
    report.sources[src.name] = files.length;
    report.pagesDiscovered += files.length;

    for (const filePath of files) {
      try {
        const rel = path.relative(src.dir, filePath).replace(/\\/g, '/');
        const urlPath = rel
          .replace(/^pages\//, '')
          .replace(/\/index\.html?$/i, '')
          .replace(/^index\.html?$/i, '')
          .replace(/\.html?$/i, '');
        const sourceUrl = `${src.baseUrl}/${urlPath}`.replace(/\/+$/, '') || src.baseUrl;

        const rawHtml = fs.readFileSync(filePath, 'utf8');
        const title = extractTitle(rawHtml) || urlPath || src.name;
        const text = htmlToStructuredText(rawHtml);

        if (text.length < 80) {
          report.failedPages += 1;
          continue;
        }

        const pageHash = sha256(text.toLowerCase().replace(/\s+/g, ' ').trim());
        if (seenContentHashes.has(pageHash)) {
          report.duplicatePages += 1;
          continue;
        }
        seenContentHashes.add(pageHash);

        // Extract FAQs from faq.html separately so Q&A stay atomic
        if (rel.toLowerCase().includes('faq.html')) {
          const extracted = extractFaqs(rawHtml, sourceUrl);
          faqs = faqs.concat(extracted);
          for (const faq of extracted) {
            records.push({
              id: faq.id,
              title: faq.question,
              product: faq.product,
              category: 'faq',
              content: `Question: ${faq.question}\nAnswer: ${faq.answer}`,
              sourceUrl: faq.sourceUrl,
              section: faq.category,
              documentType: 'faq',
              contentHash: faq.contentHash,
              indexedAt: report.generatedAt,
              sourceDate: null,
            });
            report.productsIndexed[faq.product] = (report.productsIndexed[faq.product] || 0) + 1;
            report.categoriesIndexed.faq = (report.categoriesIndexed.faq || 0) + 1;
          }
          report.pagesParsed += 1;
          continue;
        }

        const product = classifyProduct(rel, title, text);
        const category = classifyCategory(rel);
        const chunks = chunkDocument(text, 420, 60);

        chunks.forEach((chunk, idx) => {
          const cHash = sha256(`${sourceUrl}|${idx}|${chunk.content}`);
          records.push({
            id: `doc-${cHash.slice(0, 14)}`,
            title: title.replace(/Elecrocom/gi, 'Electrocom'),
            product,
            category,
            content: chunk.content.replace(/Elecrocom/gi, 'Electrocom'),
            sourceUrl,
            section: chunk.section,
            documentType: 'html_page',
            contentHash: cHash,
            indexedAt: report.generatedAt,
            sourceDate: null,
          });
          report.productsIndexed[product] = (report.productsIndexed[product] || 0) + 1;
          report.categoriesIndexed[category] = (report.categoriesIndexed[category] || 0) + 1;
        });

        report.pagesParsed += 1;
      } catch (err) {
        report.failedPages += 1;
        console.error('Failed parsing', filePath, err?.message || err);
      }
    }
  }

  // Add curated verified company fact sheet extracted from electrocom.in + easyofficesoftware.com
  const verifiedSummary = [
    {
      id: 'fact-company-overview',
      title: 'Electrocom Software Pvt. Ltd. — Verified Company Overview, Contact & Clients',
      product: 'Company',
      category: 'company',
      content: [
        'Company Name: Electrocom Software Pvt. Ltd. (ISO 9001:2015 Certified).',
        'Experience: More than 15 years in Software Development, Taxation Software, Electronics Process Control Solutions & Industrial Automation.',
        'Headquarters Address: 505, Sukhsagar Complex, Nr. Hotel Fortune Landmark, Usmanpura Cross Road, Ashram Road, Ahmedabad - 380013, Gujarat (INDIA).',
        'Phone Numbers: +91-79-27562400, +91-79-35014600.',
        'Emails: info@easyofficesoftware.com (software division), info@electrocom.in (corporate website).',
        'Websites: https://www.electrocom.in/ and https://www.easyofficesoftware.com/.',
        'Reported User Base: "Trusted by 10,000+ Tax Professionals Across India" (claimed on easyofficesoftware.com).',
        'Founder / Leadership Name: Not publicly stated on the archived official pages of electrocom.in or easyofficesoftware.com.',
        'Flagship Standalone Products: EasyOFFICE (v26.E.09, updated 10-12-2026), EasyGST (v26.G.03, updated 21-12-2026), EasyACC.',
        'Bundled EasyOFFICE Modules: EasyTAX (Income Tax), EasyTDS / eTDSR (TDS/TCS), EasyAudit (vA.26.05, updated 28-09-2026), EasyCMA (CMA Data).',
        'Secondary Products: EasyINVEST (portfolio management), EasyWEB (client document management), EasyVAT (legacy Gujarat VAT).',
        'Clients Referenced on Archived electrocom.in Logos: Arvind, Ashima, Kalory, Lubi, Mazda Limited, Nirma, Reliance Industries, Sintex, SRF, Sterlite, Tata Teleservices, HRH Group of Hotels, IFFCO, INTAS, Medilink, MOL, Pride Hotels, Suraj, TGB.',
        'Motto: Easy, Effective & Efficient Software.',
      ].join('\n'),
      sourceUrl: 'https://www.easyofficesoftware.com/about',
      section: 'Verified Company Facts',
      documentType: 'faq',
      contentHash: sha256('fact-company-overview-electrocom'),
      indexedAt: report.generatedAt,
      sourceDate: null,
    },
  ];
  records.unshift(...verifiedSummary);

  // Deduplicate exact chunk content hashes
  const uniqueRecords = [];
  const seenChunkHash = new Set();
  for (const r of records) {
    if (seenChunkHash.has(r.contentHash)) continue;
    seenChunkHash.add(r.contentHash);
    if (!r.sourceUrl || !/^https?:\/\//.test(r.sourceUrl)) {
      report.documentsWithoutValidSourceUrl += 1;
    }
    uniqueRecords.push(r);
  }

  report.faqsExtracted = faqs.length;
  report.totalChunks = uniqueRecords.length;

  fs.writeFileSync(path.join(DATA_DIR, 'knowledge-base.json'), JSON.stringify(uniqueRecords, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'faqs.json'), JSON.stringify(faqs, null, 2));
  fs.writeFileSync(path.join(DATA_DIR, 'ingestion-report.json'), JSON.stringify(report, null, 2));

  console.log('Ingestion complete:', JSON.stringify(report, null, 2));
}

main();
