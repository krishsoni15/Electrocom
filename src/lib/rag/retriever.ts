import fs from 'node:fs';
import path from 'node:path';
import { calculateOfficialPricing, type PricingCalculationResult } from './pricing';

export interface KnowledgeChunk {
  id: string;
  title: string;
  product: string;
  category: string;
  content: string;
  sourceUrl: string;
  section: string;
  documentType: string;
  contentHash: string;
  indexedAt: string;
  sourceDate: string | null;
  // Optional fields for curated Electrocom RAG Kit records (EC-001..EC-200, VID-001..VID-061)
  isCurated?: boolean;
  topic?: string;
  question?: string;
  questionHinglish?: string;
  answerText?: string;
  videoUrl?: string;
  sources?: string[];
  asOf?: string;
}

interface RawRagKitRecord {
  id: string;
  text?: string;
  question: string;
  question_hinglish?: string;
  answer: string;
  source_url: string;
  sources?: string[];
  video_url?: string;
  product: string;
  topic: string;
  faq_anchors?: string[];
  as_of?: string;
}

export interface ScoredChunk extends KnowledgeChunk {
  score: number;
  bm25Score?: number;
  vectorScore?: number;
  rerankScore?: number;
  matchType: 'exact_phrase' | 'bm25' | 'hybrid_rrf' | 'vector';
}

export interface RetrievalDebugInfo {
  originalQuery: string;
  subqueries: string[];
  rewrittenQueries: string[];
  productFilter: string;
  pricingMatch: string | null;
  fallbackTriggered: boolean;
  candidates: Array<{
    id: string;
    product: string;
    bm25: number;
    vector: number;
    rrf: number;
    rerank: number;
  }>;
  finalIds: string[];
}

export interface RetrievalBundle {
  chunks: ScoredChunk[];
  pricing: PricingCalculationResult | null;
  subqueries: string[];
  fallbackTriggered: boolean;
  debug: RetrievalDebugInfo;
}

let cachedChunks: KnowledgeChunk[] | null = null;
let cachedTokenCounts: Map<string, number>[] | null = null;
let cachedDf: Map<string, number> | null = null;
let cachedIdf: Map<string, number> | null = null;
let cachedVecNorms: number[] | null = null;
let cachedAvgLen = 100;

const STOPWORDS = new Set([
  'the', 'is', 'in', 'at', 'of', 'a', 'an', 'and', 'or', 'to', 'for', 'on', 'with',
  'by', 'as', 'are', 'be', 'it', 'this', 'that', 'from', 'can', 'do', 'does', 'what',
  'which', 'how', 'who', 'where', 'when', 'why', 'i', 'me', 'my', 'we', 'our', 'you',
  'your', 'their', 'they', 'have', 'has', 'had', 'not', 'but', 'if', 'about', 'tell',
  'please', 'want', 'need', 'give', 'also', 'would', 'should', 'could',
]);

// EasyOFFICE parent suite contains these four selectable modules
const EASYOFFICE_MODULES = new Set(['easytax', 'easytds', 'easyaudit', 'easycma']);
const SHARED_ELIGIBLE_PRODUCTS = new Set(['prices', 'contact', 'orders and support', 'demo and installation', 'downloads', 'setup', 'electrocom', 'company']);
const SHARED_ELIGIBLE_TOPICS = new Set(['price', 'contact', 'policy', 'setup', 'release']);

export type DetectedLanguage = 'gu' | 'hi' | 'hinglish' | 'en';

export function detectLanguage(query: string): DetectedLanguage {
  if (/[\u0A80-\u0AFF]/.test(query)) return 'gu';
  if (/[\u0900-\u097F]/.test(query)) return 'hi';
  if (/\b(kya|hai|hain|nahi|nhi|kitna|kitne|batao|karu|kaise|mera|mere|meri|chahiye|kaunsa|milega|baje|sahi|aur|wali|wala|liya|liye|rupaye|paisa|hota|hoti|khula|kab|kahan|kaha|ko|ke|ki|ka|se|me|mein|par|pe)\b/i.test(query)) {
    return 'hinglish';
  }
  return 'en';
}

// Light multilingual keyword mapping (Hindi / Gujarati / Hinglish -> English search terms)
// NOTE: Do NOT use the /g flag with RegExp.prototype.test() because /g is stateful via lastIndex.
const MULTILINGUAL_SYNONYMS: Array<[RegExp, string]> = [
  [/जीएसटी|GST|જીએસટી|ઇઝી\s*જીએસટી|ઈઝી\s*જીએસટી|इजी\s*जीएसटी/i, 'gst easygst gstr reconciliation'],
  [/अकाउंटिंग|अकाउंट|હિસાબ|એકાઉન્ટિંગ|ઇઝી\s*એસીસી|ઈઝી\s*એસીસી|इजी\s*एसीसी|बिलिंग|બિલિંગ/i, 'accounting easyacc inventory invoicing billing'],
  [/इनकम टैक्स|आयकर|આવકવેરો|ટેક્સ|ઇન્કમ\s*ટેક્સ/i, 'income tax easytax itr'],
  [/टीडीएस|ટીડીએસ/i, 'tds easytds 24q 26q'],
  [/ऑडिट|ઓડિટ/i, 'audit easyaudit balance sheet'],
  [/इजी\s*ऑफिस|ईजी\s*ऑफिस|ઇઝી\s*ઓફિસ|ઈઝી\s*ઓફિસ/i, 'easyoffice'],
  [/संपर्क|फोन|एड्रेस|પતા|સરનામું|ફોન|સંપર્ક|ઓફિસ/i, 'contact address phone email ahmedabad office'],
  [/प्राइस|कीमत|किंमत|ભાવ|કિંમત|કેટલા|કેટલી|રૂપિયા|ખર્ચ|કુલ|दाम|रुपये|कितना|कितने|खर्च|कुल|फीस/i, 'price pricing cost total rate package quote'],
  [/क्लाउड|ક્લાઉડ|ડેસ્કટોપ|डेस्कटॉप/i, 'cloud lan desktop'],
  [/इन्वेंटरी|સ્ટોક|ઇન્વેન્ટરી|ઈન્વેન્ટરી|स्टॉक/i, 'inventory stock easyacc'],
  [/टेक्सटाइल|गार्मेंट|કપડા|ટેક્સટાઇલ|ટેક્ષટાઇલ|ગાર્મેન્ટ/i, 'easyacc textile garment billing inventory'],
  [/डेमो|ડેમો/i, 'demo download contact'],
  [/क्या है|શું છે/i, 'overview features'],
  [/शनिवार|શનિવાર|સમય|समय|बजे|खुला|ખુલ્લું|ટાયમિંગ/i, 'working hours timing saturday weekday'],
  [/रिकंसिलिएशन|रिकन्साइल|मैच|मिसमैच|मिलान|રિકન્સિલિયેશન|મેચ|મિસમેચ|ઇન્વોઇસ|इन्वॉइस/i, 'gstr-2b 2b reconciliation mismatch invoice easygst'],
  [/टैली|ટેલી|इंपोर्ट|ઇમ્પોર્ટ|एक्सपोर्ट|એક્સપોર્ટ/i, 'tally trial balance import export json'],
  [/सपोर्ट|હેલ્પ|સપોર્ટ/i, 'support help contact'],
  [/रिफंड|રિફંડ/i, 'refund policy'],
  [/व्हाट्सएप|વોટ્સએપ/i, 'whatsapp 7046062400'],
  // Typo & intent expansions (preserving product names, financial figures, form numbers, technical terms)
  [/\b(thsi|ths)\b/i, 'this'],
  [/\b(ompany|comapny|cmpany|compny|copmany)\b/i, 'company electrocom overview'],
  [/\b(years|old|age|founded|established|since|history|experience)\b/i, 'experience years company electrocom overview'],
  [/\b(founder|fonder|foundr|owner|ceo|director|boss|started)\b/i, 'founder leadership company electrocom overview'],
  [/\b(clint|cleint|client|clients|custmer|cusotmer|customer|customers|testimonial|review)\b/i, 'clients customers testimonials'],
  [/\b(contct|cntact|phon|nmbr|number|adress|addres|location)\b/i, 'contact phone address ahmedabad sukhsagar'],
  [/\b(easyofice|esyoffice|easyoffce|ezyoffice|easyofis|easyoffis)\b/i, 'easyoffice'],
  [/\b(easyac|esyacc)\b/i, 'easyacc'],
  [/\b(easygs|esygst)\b/i, 'easygst'],
  [/\b(inventry|invntory|billng|biling)\b/i, 'inventory billing easyacc'],
  [/\b(textile|garment|saree|fabric|cloth|retail|shop|trading|manufacturing|engineering)\b/i, 'easyacc accounting billing inventory textile garment'],
  // Hinglish / RAG-Kit intent expansions
  [/\b(rate|paisa|kitne|kitna|cost|charge|charges|fee|fees|price|pricing|plan|bundle|package)\b/i, 'price pricing cost bundle plan'],
  [/\b(timing|time|baje|open|hours|working|saturday|sunday|weekday)\b/i, 'working hours timing saturday weekday'],
  [/\b(dektop|desktp|destop)\b/i, 'desktop'],
  [/\b(reconcilation|reconsilation|mismatch|mismatched)\b/i, 'reconciliation mismatch'],
  [/\b(video|tutorial|training|youtube|recording|demo\s+video)\b/i, 'video tutorial training youtube'],
  [/\b(loom|stoppage|factory|automation|logger|scanner|temperature)\b/i, 'industrial automation loom temperature scanner'],
  [/\b(refund|cancel|cancellation|return\s+policy|transfer)\b/i, 'refund policy licence transfer'],
  [/\b(surrender|format|crash|reinstall)\b/i, 'surrender format licence key'],
  [/\b(whatsapp|wa\.me)\b/i, 'whatsapp 7046062400'],
  [/\b(livecare|remote|anydesk|teamviewer)\b/i, 'livecare remote support'],
  [/\b(chromedriver|chrome\s+driver|selenium)\b/i, 'chromedriver browser automation'],
  [/\b(2b|gstr-?2b)\b/i, 'gstr-2b 2b reconciliation mismatch'],
  [/\b(26as|form\s*26as)\b/i, '26as txt import'],
  [/\b(27a|form\s*27a)\b/i, '27a form print'],
  [/\b(24q|26q|24g)\b/i, 'tds easytds'],
  [/\b(3cd|udin)\b/i, 'easyaudit audit 3cd udin'],
  [/\b(mpbf|fund\s+flow)\b/i, 'easycma cma mpbf fund flow'],
  [/\b(qrmp|iff|ims)\b/i, 'easygst qrmp iff ims'],
  [/\btrial\s*balance\b/i, 'tally trial balance json import assessee dashboard'],
];

function normalizeQuery(q: string): string {
  let out = q.trim();
  for (const [re, expansion] of MULTILINGUAL_SYNONYMS) {
    if (re.test(out)) {
      out += ' ' + expansion;
    }
  }
  return out;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    // Unicode-aware: preserve Latin, Devanagari (Hindi), Gujarati, digits, combining marks, and ₹
    .replace(/[^\p{L}\p{N}\p{M}\-/₹]+/gu, ' ')
    .split(/\s+/)
    .filter((t) => (t.length > 1 || /^\d+$/.test(t)) && !STOPWORDS.has(t));
}

function isVideoIntent(query: string): boolean {
  return /\b(video|tutorial|training|youtube|recording|walkthrough|watch|demo\s+video|dikhao)\b/i.test(query);
}

function isIndustrialIntent(query: string): boolean {
  return /\b(loom|stoppage|factory|industrial|automation|data\s*logger|logger|temperature|scanner|controller|relay|timer|counter|sensor|meter|pid|display\s*unit|electronic\s*instrument|am[1-6])\b/i.test(
    query
  );
}

function isProcedureIntent(query: string): boolean {
  return /\b(how\s+(?:do|to|can)|step|steps|process|procedure|import|export|transfer|install|setup|configure|collect|kaise|tarika)\b/i.test(
    query
  );
}

function isPricingIntent(query: string): boolean {
  return (
    /\b(price|pricing|cost|rate|rates|fee|fees|charge|charges|kitna|kitne|paisa|budget|quote|gst|total|package|bundle|plan|light|popular|professional|assessee|assessees)\b/i.test(query) ||
    /(કિંમત|ભાવ|કેટલા|કેટલી|રૂપિયા|ખર્ચ|કુલ|कीमत|किंमत|दाम|रुपये|कितना|कितने|खर्च|कुल|फीस)/.test(query)
  );
}

/**
 * Split multi-intent user questions into independent subqueries so every part
 * receives its own retrieval pass and deduplicated evidence.
 */
export function decomposeQuery(query: string): string[] {
  const trimmed = query.trim();
  // First split on explicit question marks / newlines / semicolons
  let parts = trimmed
    .split(/(?<=\?)\s+|\s*;\s*|\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 6);

  // If still a single sentence, split on strong conjunctions joining independent intents
  if (parts.length === 1) {
    const conjParts = parts[0]
      .split(/\s+(?:and\s+also|also\s+tell|and\s+what|and\s+when|and\s+how|and\s+where|and\s+is|and\s+can|and\s+does|aur\s+batao|aur\s+kya|aur\s+kab|aur\s+office|aur\s+saturday|aur\s+timing|and\s+saturday|and\s+timing|and\s+working\s+hours|and\s+office\s+hours|and\s+price)\b/i)
      .map((p) => p.trim())
      .filter((p) => p.length >= 5);

    if (conjParts.length >= 2) {
      // Re-attach keywords that split consumed
      const lower = parts[0].toLowerCase();
      const rebuilt: string[] = [];
      let cursor = 0;
      const re = /\s+(?:and\s+also|also\s+tell|and\s+what|and\s+when|and\s+how|and\s+where|and\s+is|and\s+can|and\s+does|aur\s+batao|aur\s+kya|aur\s+kab|aur\s+office|aur\s+saturday|aur\s+timing|and\s+saturday|and\s+timing|and\s+working\s+hours|and\s+office\s+hours|and\s+price)\b/gi;
      let match: RegExpExecArray | null;
      while ((match = re.exec(lower)) !== null) {
        const left = trimmed.slice(cursor, match.index).trim();
        if (left.length >= 5) rebuilt.push(left);
        // Keep the second keyword (skip "and "/"aur ")
        cursor = match.index + match[0].replace(/\s+(?:and|aur|also)\s+/i, ' ').indexOf(match[0].replace(/^\s*(?:and|aur|also)\s+/i, '').trim());
        const cleanedJoin = match[0].trim().replace(/^(?:and|aur|also)\s+/i, '').trim();
        cursor = match.index + match[0].toLowerCase().indexOf(cleanedJoin.toLowerCase());
      }
      const tail = trimmed.slice(cursor).trim();
      if (tail.length >= 5) rebuilt.push(tail);
      if (rebuilt.length >= 2) parts = rebuilt;
    }
  }

  // Also explicitly extract a Saturday/timing subquery if present alongside another topic
  if (parts.length === 1 && /\b(saturday|sunday|working\s+hours|office\s+hours|timing|timings)\b/i.test(trimmed) && trimmed.split(/\s+/).length >= 8) {
    parts = [trimmed, 'office working hours timing Saturday weekday'];
  }

  return Array.from(new Set(parts.slice(0, 4)));
}

function loadCuratedRagKit(): KnowledgeChunk[] {
  const kitPath = path.join(process.cwd(), 'data', 'rag-kit', 'Electrocom-RAG.jsonl');
  if (!fs.existsSync(kitPath)) return [];
  const raw = fs.readFileSync(kitPath, 'utf8').trim();
  if (!raw) return [];

  const records: KnowledgeChunk[] = [];
  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const r = JSON.parse(trimmed) as RawRagKitRecord;
      const isVideo = r.topic === 'video';
      const content = [
        `Question: ${r.question}`,
        r.question_hinglish ? `Hinglish: ${r.question_hinglish}` : '',
        `Answer: ${r.answer}`,
        r.video_url ? `Video URL: ${r.video_url}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      records.push({
        id: r.id,
        title: r.question,
        product: r.product || 'Electrocom',
        category: r.topic || 'general',
        content,
        sourceUrl: r.source_url,
        section: r.topic || 'curated',
        documentType: isVideo ? 'video_tutorial' : 'curated_qa',
        contentHash: r.id,
        indexedAt: r.as_of || '2026-12-29',
        sourceDate: r.as_of || '2026-12-29',
        isCurated: true,
        topic: r.topic,
        question: r.question,
        questionHinglish: r.question_hinglish,
        answerText: r.answer,
        videoUrl: r.video_url,
        sources: r.sources,
        asOf: r.as_of || '2026-12-29',
      });
    } catch {
      // Skip malformed line safely
    }
  }
  return records;
}

export function loadKnowledgeBase(): KnowledgeChunk[] {
  if (cachedChunks) return cachedChunks;

  const curated = loadCuratedRagKit();
  const kbPath = path.join(process.cwd(), 'data', 'knowledge-base.json');
  const scraped: KnowledgeChunk[] = fs.existsSync(kbPath)
    ? (JSON.parse(fs.readFileSync(kbPath, 'utf8')) as KnowledgeChunk[])
    : [];

  cachedChunks = [...curated, ...scraped];

  // Precompute BM25 + TF-IDF cosine vector norms once
  cachedTokenCounts = [];
  cachedDf = new Map<string, number>();
  let totalLen = 0;

  for (const chunk of cachedChunks) {
    const searchable = chunk.isCurated
      ? `${chunk.title} ${chunk.questionHinglish || ''} ${chunk.product} ${chunk.topic || ''} ${chunk.answerText || ''}`
      : `${chunk.title} ${chunk.product} ${chunk.section} ${chunk.content}`;
    const tokens = tokenize(searchable);
    totalLen += tokens.length;
    const tf = new Map<string, number>();
    const seen = new Set<string>();
    for (const t of tokens) {
      tf.set(t, (tf.get(t) || 0) + 1);
      if (!seen.has(t)) {
        seen.add(t);
        cachedDf.set(t, (cachedDf.get(t) || 0) + 1);
      }
    }
    cachedTokenCounts.push(tf);
  }

  const N = cachedChunks.length;
  cachedAvgLen = N > 0 ? totalLen / N : 100;
  cachedIdf = new Map<string, number>();
  for (const [term, df] of cachedDf.entries()) {
    cachedIdf.set(term, Math.log((N + 1) / (df + 1)) + 1);
  }

  cachedVecNorms = cachedTokenCounts.map((tfMap) => {
    let sumSq = 0;
    for (const [term, tf] of tfMap.entries()) {
      const w = (1 + Math.log(tf)) * (cachedIdf?.get(term) || 1);
      sumSq += w * w;
    }
    return Math.sqrt(sumSq) || 1;
  });

  return cachedChunks;
}

/**
 * Product-aware eligibility filter:
 * - EasyTAX, EasyTDS, EasyAudit, EasyCMA belong to the EasyOFFICE suite.
 * - Pricing, contact, policy, setup, release & support records stay eligible under product filters.
 * - Industrial automation records are excluded for pure software questions.
 */
function isChunkEligible(
  chunk: KnowledgeChunk,
  productFilter: string | undefined,
  includeVideos: boolean,
  includeIndustrial: boolean
): boolean {
  if (chunk.topic === 'video' && !includeVideos) return false;

  const prodLower = chunk.product.toLowerCase();
  const isIndustrialChunk = chunk.topic === 'industrial' || prodLower === 'industrial automation';
  if (isIndustrialChunk && !includeIndustrial) return false;

  if (!productFilter || productFilter === 'ALL') return true;

  const filterLower = productFilter.toLowerCase();
  if (prodLower === filterLower) return true;
  if (filterLower === 'easyoffice' && EASYOFFICE_MODULES.has(prodLower)) return true;
  if (EASYOFFICE_MODULES.has(filterLower) && prodLower === 'easyoffice') return true;
  if (SHARED_ELIGIBLE_PRODUCTS.has(prodLower)) return true;
  if (chunk.topic && SHARED_ELIGIBLE_TOPICS.has(chunk.topic)) return true;

  return false;
}

function bm25Search(
  queryTokens: string[],
  chunks: KnowledgeChunk[],
  productFilter: string | undefined,
  includeVideos: boolean,
  includeIndustrial: boolean,
  limit = 20
): Array<{ idx: number; score: number }> {
  const N = chunks.length;
  const k1 = 1.5;
  const b = 0.75;
  const results: Array<{ idx: number; score: number }> = [];

  for (let i = 0; i < N; i++) {
    const chunk = chunks[i];
    if (!isChunkEligible(chunk, productFilter, includeVideos, includeIndustrial)) continue;

    const tfMap = cachedTokenCounts?.[i];
    if (!tfMap) continue;
    let docLen = 0;
    for (const v of tfMap.values()) docLen += v;

    let score = 0;
    for (const q of queryTokens) {
      const tf = tfMap.get(q) || 0;
      if (tf === 0) continue;
      const df = cachedDf?.get(q) || 0;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      score += idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (docLen / cachedAvgLen))));
    }

    if (score > 0) results.push({ idx: i, score });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

/**
 * Sparse TF-IDF cosine similarity vector channel (local semantic proxy, zero external latency).
 */
function vectorCosineSearch(
  queryTokens: string[],
  chunks: KnowledgeChunk[],
  productFilter: string | undefined,
  includeVideos: boolean,
  includeIndustrial: boolean,
  limit = 20
): Array<{ idx: number; score: number }> {
  const qTf = new Map<string, number>();
  for (const t of queryTokens) qTf.set(t, (qTf.get(t) || 0) + 1);

  const qWeights = new Map<string, number>();
  let qSumSq = 0;
  for (const [term, tf] of qTf.entries()) {
    const idf = cachedIdf?.get(term) || 0;
    if (idf === 0) continue;
    const w = (1 + Math.log(tf)) * idf;
    qWeights.set(term, w);
    qSumSq += w * w;
  }
  const qNorm = Math.sqrt(qSumSq);
  if (qNorm === 0) return [];

  const results: Array<{ idx: number; score: number }> = [];
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    if (!isChunkEligible(chunk, productFilter, includeVideos, includeIndustrial)) continue;

    const docTf = cachedTokenCounts?.[i];
    const docNorm = cachedVecNorms?.[i] || 1;
    if (!docTf) continue;

    let dot = 0;
    for (const [term, qw] of qWeights.entries()) {
      const tf = docTf.get(term);
      if (!tf) continue;
      const dw = (1 + Math.log(tf)) * (cachedIdf?.get(term) || 1);
      dot += qw * dw;
    }

    if (dot > 0) {
      results.push({ idx: i, score: dot / (qNorm * docNorm) });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

function phraseAndEntitySearch(
  rawQuery: string,
  chunks: KnowledgeChunk[],
  productFilter: string | undefined,
  includeVideos: boolean,
  includeIndustrial: boolean,
  limit = 20
): Array<{ idx: number; score: number }> {
  const qLower = rawQuery.toLowerCase().trim();
  const entities = [
    'easyoffice', 'easygst', 'easyacc', 'easytax', 'easytds', 'easyaudit', 'easycma', 'easyinvest',
    '26.e.09', '26.g.03', 'a.26.05', '25.a.04', '26.v.01', '27562400', '35014600', '7046062400',
    'ahmedabad', 'sukhsagar', 'gstr-2b', '2b', '26as', '27a', '24q', '26q', '24g', '3cd', 'udin',
    'mpbf', 'qrmp', 'iff', 'ims', 'vda', '115ub', 'itr-v', 'livecare', 'chromedriver', 'loom',
    'whatsapp', 'refund', 'surrender', 'saturday', 'price', 'pricing', 'busy', 'marg', 'tally',
    'trial balance', 'cloud', 'desktop', 'lan', '100', '200', '250', '8900', '14000', '11000',
  ];
  const matchedEntities = entities.filter((e) => qLower.includes(e));

  const results: Array<{ idx: number; score: number }> = [];
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    if (!isChunkEligible(chunk, productFilter, includeVideos, includeIndustrial)) continue;

    const hay = `${chunk.title} ${chunk.questionHinglish || ''} ${chunk.product} ${chunk.content}`.toLowerCase();
    let score = 0;
    if (qLower.length >= 6 && hay.includes(qLower)) score += 12;
    for (const ent of matchedEntities) {
      if (hay.includes(ent)) score += 3;
      if (chunk.product.toLowerCase() === ent) score += 4;
    }
    if (score > 0) results.push({ idx: i, score });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

interface CandidateScore {
  idx: number;
  bm25: number;
  vector: number;
  rrf: number;
  rerank: number;
}

function rerankCandidates(
  candidates: CandidateScore[],
  chunks: KnowledgeChunk[],
  rawQuery: string,
  expandedQuery: string,
  includeVideos: boolean,
  pricing: PricingCalculationResult | null
): CandidateScore[] {
  const qLower = rawQuery.toLowerCase();
  const isPricing = isPricingIntent(rawQuery);
  const isProc = isProcedureIntent(rawQuery);
  const qTerms = new Set(tokenize(expandedQuery));

  const mentionsEasyOfficeSuite = /\b(easyoffice|easy\s*office|income\s*tax|easytax|itr|tds|etds|easytds|audit|easyaudit|cma|easycma)\b/i.test(rawQuery);
  const mentionsEasyGst = /\b(easygst|easy\s*gst|gstr-?\d|2b|2a|qrmp|iff|ims)\b/i.test(rawQuery);
  const mentionsEasyAcc = /\b(easyacc|easy\s*acc|textile|garment|inventory|billing|stock|cheque)\b/i.test(rawQuery);

  for (const c of candidates) {
    const chunk = chunks[c.idx];
    const prodLower = chunk.product.toLowerCase();
    let boost = 1.0;

    // 1. Source quality tier
    if (chunk.isCurated) {
      boost *= includeVideos && chunk.topic === 'video' ? 1.85 : 1.45;
    } else if (chunk.documentType === 'faq') {
      boost *= isProc ? 1.65 : 1.2;
    } else if (chunk.category === 'product' || chunk.category === 'downloads' || chunk.category === 'support') {
      boost *= 1.1;
    }

    // 2. Deterministic pricing match alignment
    if (pricing && pricing.sourceIds.includes(chunk.id)) {
      boost *= 2.8;
    } else if (isPricing && chunk.topic === 'price') {
      boost *= 1.6;
      // Suppress wrong-product pricing records
      if (mentionsEasyOfficeSuite && !mentionsEasyGst && /easygst/i.test(chunk.title)) boost *= 0.35;
      if (mentionsEasyOfficeSuite && !mentionsEasyAcc && /easyacc/i.test(chunk.title)) boost *= 0.35;
      if (mentionsEasyGst && !mentionsEasyOfficeSuite && /easyoffice/i.test(chunk.title)) boost *= 0.35;
      if (mentionsEasyAcc && !mentionsEasyOfficeSuite && /easyoffice/i.test(chunk.title)) boost *= 0.35;
    }

    // 3. Product-aware suite alignment
    if (mentionsEasyOfficeSuite && !mentionsEasyGst && prodLower === 'easygst') boost *= 0.5;
    if (mentionsEasyOfficeSuite && !mentionsEasyAcc && prodLower === 'easyacc') boost *= 0.5;
    if (mentionsEasyGst && !mentionsEasyOfficeSuite && (prodLower === 'easyoffice' || EASYOFFICE_MODULES.has(prodLower))) boost *= 0.6;
    if (mentionsEasyAcc && !mentionsEasyOfficeSuite && (prodLower === 'easyoffice' || EASYOFFICE_MODULES.has(prodLower))) boost *= 0.6;

    // 4. Exact procedure FAQ boost (so exact step order like Tally Trial Balance surfaces)
    if (isProc && /tally/i.test(qLower) && /tally/i.test(chunk.title) && /trial|balance\s*sheet|profit/i.test(chunk.content)) {
      boost *= 1.75;
    }

    // 5. Query-term title overlap bonus
    const titleTokens = tokenize(`${chunk.title} ${chunk.questionHinglish || ''}`);
    let titleHits = 0;
    for (const t of titleTokens) {
      if (qTerms.has(t)) titleHits++;
    }
    if (titleTokens.length > 0) {
      boost *= 1 + Math.min(0.4, (titleHits / Math.max(3, titleTokens.length)) * 0.6);
    }

    // 6. Saturday/working-hours exact alignment
    if (/\b(saturday|sunday|working\s+hours|office\s+hours|timing|timings)\b/i.test(qLower) && chunk.id === 'EC-011') {
      boost *= 2.4;
    }

    c.rerank = c.rrf * boost;
  }

  return candidates.sort((a, b) => b.rerank - a.rerank);
}

function retrieveSingleSubquery(
  subquery: string,
  chunks: KnowledgeChunk[],
  productFilter: string | undefined,
  includeVideos: boolean,
  includeIndustrial: boolean,
  pricing: PricingCalculationResult | null
): { ranked: CandidateScore[]; rewritten: string } {
  const expanded = normalizeQuery(subquery);
  const queryTokens = tokenize(expanded);

  const bm25Hits = bm25Search(queryTokens, chunks, productFilter, includeVideos, includeIndustrial, 20);
  const vecHits = vectorCosineSearch(queryTokens, chunks, productFilter, includeVideos, includeIndustrial, 20);
  const phraseHits = phraseAndEntitySearch(expanded, chunks, productFilter, includeVideos, includeIndustrial, 20);

  const K = 60;
  const map = new Map<number, CandidateScore>();
  const ensure = (idx: number) => {
    let entry = map.get(idx);
    if (!entry) {
      entry = { idx, bm25: 0, vector: 0, rrf: 0, rerank: 0 };
      map.set(idx, entry);
    }
    return entry;
  };

  bm25Hits.forEach((h, rank) => {
    const e = ensure(h.idx);
    e.bm25 = h.score;
    e.rrf += 1 / (K + rank + 1);
  });
  vecHits.forEach((h, rank) => {
    const e = ensure(h.idx);
    e.vector = h.score;
    e.rrf += 1 / (K + rank + 1);
  });
  phraseHits.forEach((h, rank) => {
    const e = ensure(h.idx);
    e.rrf += 1 / (K + rank + 1);
  });

  // Top 20 fused candidates -> rerank
  const top20 = Array.from(map.values())
    .sort((a, b) => b.rrf - a.rrf)
    .slice(0, 20);

  const reranked = rerankCandidates(top20, chunks, subquery, expanded, includeVideos, pricing);
  return { ranked: reranked, rewritten: expanded };
}

/**
 * Full hybrid RAG retrieval pipeline:
 * 1. Multi-intent query decomposition
 * 2. Deterministic pricing engine check
 * 3. Hybrid BM25 + TF-IDF Cosine Vector + Entity/Phrase -> RRF (top 20)
 * 4. Product-aware & intent-aware reranker (top 6–8)
 * 5. Automatic fallback retry if evidence is weak
 * 6. Structured dev-only debug trace
 */
export function retrieveKnowledgeBundle(
  query: string,
  options?: { topK?: number; productFilter?: string }
): RetrievalBundle {
  const topK = options?.topK ?? 7;
  const productFilter = options?.productFilter || 'ALL';
  const chunks = loadKnowledgeBase();
  const pricing = calculateOfficialPricing(query);
  const subqueries = decomposeQuery(query);

  if (chunks.length === 0) {
    return {
      chunks: [],
      pricing,
      subqueries,
      fallbackTriggered: true,
      debug: {
        originalQuery: query,
        subqueries,
        rewrittenQueries: [],
        productFilter,
        pricingMatch: pricing?.label || null,
        fallbackTriggered: true,
        candidates: [],
        finalIds: [],
      },
    };
  }

  const includeVideos = isVideoIntent(query);
  const includeIndustrial = isIndustrialIntent(query);

  const rewrittenQueries: string[] = [];
  const merged = new Map<number, CandidateScore>();

  // Multi-intent retrieval: ensure every subquery gets its top evidence into the pool
  const perSubTopIds: number[] = [];
  for (const sq of subqueries) {
    const { ranked, rewritten } = retrieveSingleSubquery(sq, chunks, productFilter, includeVideos, includeIndustrial, pricing);
    rewrittenQueries.push(rewritten);
    if (ranked.length > 0) perSubTopIds.push(ranked[0].idx);
    if (subqueries.length >= 2 && ranked.length > 1) perSubTopIds.push(ranked[1].idx);

    for (const c of ranked) {
      const existing = merged.get(c.idx);
      if (!existing || c.rerank > existing.rerank) {
        merged.set(c.idx, c);
      }
    }
  }

  // Fallback retry: if filtered search returns < 2 candidates, widen to ALL products & allow broader terms
  let fallbackTriggered = false;
  if (merged.size < 2 && productFilter !== 'ALL') {
    fallbackTriggered = true;
    const { ranked, rewritten } = retrieveSingleSubquery(query, chunks, 'ALL', includeVideos, true, pricing);
    rewrittenQueries.push(`[fallback:ALL] ${rewritten}`);
    for (const c of ranked) {
      const existing = merged.get(c.idx);
      if (!existing || c.rerank > existing.rerank) merged.set(c.idx, c);
    }
  }

  const sortedCandidates = Array.from(merged.values()).sort((a, b) => b.rerank - a.rerank);

  const selected: ScoredChunk[] = [];
  const usedIds = new Set<string>();
  const urlCount = new Map<string, number>();

  const pushChunk = (idx: number, scores?: CandidateScore, matchType: ScoredChunk['matchType'] = 'hybrid_rrf') => {
    const chunk = chunks[idx];
    if (!chunk || usedIds.has(chunk.id)) return;
    selected.push({
      ...chunk,
      score: scores?.rerank ?? 1,
      bm25Score: scores?.bm25,
      vectorScore: scores?.vector,
      rerankScore: scores?.rerank,
      matchType,
    });
    usedIds.add(chunk.id);
    urlCount.set(chunk.sourceUrl, (urlCount.get(chunk.sourceUrl) || 0) + 1);
  };

  // 1. Pin deterministic pricing source records (e.g. EC-139, EC-142) first
  if (pricing) {
    for (const sid of pricing.sourceIds) {
      const idx = chunks.findIndex((c) => c.id === sid);
      if (idx >= 0) pushChunk(idx, merged.get(idx), 'exact_phrase');
    }
  }

  // 2. For multi-intent queries, guarantee top hit(s) per subquery
  if (subqueries.length >= 2) {
    for (const idx of perSubTopIds) {
      if (selected.length >= topK) break;
      pushChunk(idx, merged.get(idx), 'hybrid_rrf');
    }
  }

  // 3. Company overview ONLY when specifically asking about company history/age/founder/clients/ISO
  const isCompanyBioIntent = /\b(founder|fonder|owner|ceo|history|years\s+old|how\s+old|established|since|iso|clients|client\s+list|customers|about\s+electrocom|what\s+does\s+electrocom\s+do)\b/i.test(
    query
  );
  if (isCompanyBioIntent && selected.length < topK) {
    const ovIdx = chunks.findIndex((c) => c.id === 'fact-company-overview');
    if (ovIdx >= 0) pushChunk(ovIdx, merged.get(ovIdx), 'exact_phrase');
  }

  // 4. Fill remaining slots up to topK with highest reranked diverse candidates
  for (const c of sortedCandidates) {
    if (selected.length >= topK) break;
    const chunk = chunks[c.idx];
    if (usedIds.has(chunk.id)) continue;
    const count = urlCount.get(chunk.sourceUrl) || 0;
    if (count >= 2 && chunk.documentType !== 'faq' && !chunk.isCurated) continue;
    pushChunk(c.idx, c, 'hybrid_rrf');
  }

  const debug: RetrievalDebugInfo = {
    originalQuery: query,
    subqueries,
    rewrittenQueries,
    productFilter,
    pricingMatch: pricing?.label || null,
    fallbackTriggered,
    candidates: sortedCandidates.slice(0, 12).map((c) => ({
      id: chunks[c.idx].id,
      product: chunks[c.idx].product,
      bm25: Number(c.bm25.toFixed(3)),
      vector: Number(c.vector.toFixed(3)),
      rrf: Number(c.rrf.toFixed(4)),
      rerank: Number(c.rerank.toFixed(4)),
    })),
    finalIds: selected.map((s) => s.id),
  };

  if (process.env.NODE_ENV !== 'production') {
    console.log('[Electro AI RAG]', JSON.stringify(debug));
  }

  return { chunks: selected, pricing, subqueries, fallbackTriggered, debug };
}

// Backwards-compatible wrapper used by existing scripts/routes
export function retrieveKnowledge(
  query: string,
  options?: { topK?: number; productFilter?: string }
): ScoredChunk[] {
  return retrieveKnowledgeBundle(query, options).chunks;
}
