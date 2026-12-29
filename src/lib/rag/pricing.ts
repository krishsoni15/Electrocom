export interface PricingCalculationResult {
  matched: boolean;
  label: string;
  product: 'EasyOFFICE' | 'EasyGST' | 'EasyACC';
  includedModules: string[];
  clientLimit: string;
  basePriceInr: number;
  gstRatePercent: number;
  gstAmountInr: number;
  totalWithGstInr: number;
  lanNote: string;
  snapshotDate: string;
  sourceIds: string[];
  sourceUrl: string;
  summaryText: string;
}

const SNAPSHOT_DATE = '29 Dec 2026';
const PRICE_PDF_URL = 'https://www.easyofficesoftware.com/price/SOFTWARE_PRICE.pdf';
const GST_RATE = 18;

function buildResult(
  params: Omit<PricingCalculationResult, 'matched' | 'gstRatePercent' | 'gstAmountInr' | 'totalWithGstInr' | 'snapshotDate' | 'sourceUrl' | 'summaryText' | 'lanNote'> & {
    lanNote?: string;
  }
): PricingCalculationResult {
  // Deterministic integer-paise math to avoid floating point issues
  const basePaise = params.basePriceInr * 100;
  const gstPaise = Math.round((basePaise * GST_RATE) / 100);
  const totalPaise = basePaise + gstPaise;
  const gstAmountInr = gstPaise / 100;
  const totalWithGstInr = totalPaise / 100;
  const lanNote = params.lanNote ?? 'LAN activation charges are separate (single-user base licence).';

  const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  const summaryText = [
    `Deterministic Price Calculation (${params.label}, snapshot ${SNAPSHOT_DATE}):`,
    `- Base Price: ${fmt(params.basePriceInr)} (single user, ${params.clientLimit})`,
    `- Included Modules: ${params.includedModules.join(', ')}`,
    `- GST (${GST_RATE}%): ${fmt(gstAmountInr)}`,
    `- Total Payable (incl. 18% GST): ${fmt(totalWithGstInr)}`,
    `- Note: ${lanNote}`,
  ].join('\n');

  return {
    matched: true,
    label: params.label,
    product: params.product,
    includedModules: params.includedModules,
    clientLimit: params.clientLimit,
    basePriceInr: params.basePriceInr,
    gstRatePercent: GST_RATE,
    gstAmountInr,
    totalWithGstInr,
    lanNote,
    snapshotDate: SNAPSHOT_DATE,
    sourceIds: params.sourceIds,
    sourceUrl: PRICE_PDF_URL,
    summaryText,
  };
}

function extractClientCount(query: string): number | null {
  // Match patterns like "200 clients", "250 assessees", "100 client", "50 returns", "for 200"
  const m = query.match(/\b(\d{1,5})\s*(?:client|clients|assessee|assessees|party|parties|user|users|file|files|return|returns)?\b/i);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  // Ignore years, versions, percentages, GSTIN numbers, or phone numbers
  if (n >= 1900 && n <= 2100) return null;
  if (n === 18) return null;
  if (n > 10000) return null;
  // Require client/assessee context unless it's a known tier number
  const hasCountWord = /\b\d{1,5}\s*(?:client|clients|assessee|assessees|party|parties|file|files)\b/i.test(query);
  if (!hasCountWord && ![100, 200, 250].includes(n)) return null;
  return n;
}

/**
 * Deterministic official pricing engine backed by Electrocom's SOFTWARE_PRICE.pdf
 * (verified records EC-137 through EC-142, snapshot 29 Dec 2026).
 * Returns null if the query is not a pricing/cost/package calculation query.
 */
export function calculateOfficialPricing(query: string): PricingCalculationResult | null {
  const q = query.toLowerCase();
  const isPricingQuery =
    /\b(price|pricing|cost|rate|rates|fee|fees|charge|charges|kitna|kitne|paisa|budget|quote|gst\s+total|total|package|bundle|plan|popular|light|professional)\b/i.test(q) ||
    /(કિંમત|ભાવ|કેટલા|કેટલી|રૂપિયા|ખર્ચ|કુલ|પ્લાન|પેકેજ|कीमत|किंमत|दाम|रुपये|रुपए|कितना|कितने|खर्च|कुल|प्लान|पैकेज|रेट|फीस)/.test(query) ||
    (/\b\d{1,4}\s*(?:client|clients|assessee|assessees|क्लाइंट|ક્લાયન્ટ)\b/i.test(q) && /\b(income\s*tax|itr|tds|etds|audit|cma|gst|easyoffice|easygst|easyacc|software)\b/i.test(q));

  if (!isPricingQuery) return null;

  const hasIncomeTax = /\b(income\s*tax|easytax|itr|\bit\b)\b/i.test(q) || /(इनकम\s*टैक्स|आयकर|આવકવેરો|ઇન્કમ\s*ટેક્સ)/.test(query);
  const hasTds = /\b(tds|etds|easytds)\b/i.test(q) || /(टीडीएस|ટીડીએસ)/.test(query);
  const hasAudit = /\b(audit|easyaudit|balance\s*sheet)\b/i.test(q) || /(ऑडिट|ઓડિટ)/.test(query);
  const hasCma = /\b(cma|easycma)\b/i.test(q) || /(सीएमए|સીએમએ)/.test(query);
  const hasEasyOffice = /\b(easyoffice|easy\s*office|ezyoffice)\b/i.test(q) || /(इजी\s*ऑफिस|ईजी\s*ऑफिस|ઇઝી\s*ઓફિસ|ઈઝી\s*ઓફિસ)/.test(query) || hasIncomeTax || hasTds || hasAudit || hasCma;
  const hasEasyGst = /\b(easygst|easy\s*gst)\b/i.test(q) || /(इजी\s*जीएसटी|ईजी\s*जीएसटी|ઇઝી\s*જીએસટી|ઈઝી\s*જીએસટી)/.test(query);
  const hasEasyAcc = /\b(easyacc|easy\s*acc)\b/i.test(q) || /(इजी\s*एसीसी|ईजी\s*एसीसी|ઇઝી\s*એસીસી|ઈઝી\s*એસીસી)/.test(query);

  const clientCount = extractClientCount(q);

  // EasyACC single-user pricing (EC-141, EC-142)
  if (hasEasyAcc && !hasEasyGst && !hasEasyOffice) {
    return buildResult({
      label: 'EasyACC (Single User)',
      product: 'EasyACC',
      includedModules: ['Accounting', 'Billing', 'Inventory'],
      clientLimit: 'Single user',
      basePriceInr: 11000,
      sourceIds: ['EC-141', 'EC-142'],
    });
  }

  // EasyGST tier pricing (EC-140, EC-142)
  if (hasEasyGst && !hasEasyOffice) {
    if (/\blight\b/i.test(q) || (clientCount !== null && clientCount <= 100)) {
      return buildResult({
        label: 'EasyGST Light',
        product: 'EasyGST',
        includedModules: ['EasyGST'],
        clientLimit: 'Up to 100 assessees',
        basePriceInr: 3900,
        sourceIds: ['EC-140', 'EC-142'],
      });
    }
    if (/\bpopular\b/i.test(q) || (clientCount !== null && clientCount <= 250)) {
      return buildResult({
        label: 'EasyGST Popular',
        product: 'EasyGST',
        includedModules: ['EasyGST'],
        clientLimit: 'Up to 250 assessees',
        basePriceInr: 4900,
        sourceIds: ['EC-140', 'EC-142'],
      });
    }
    if (/\bprofessional\b|\bpro\b/i.test(q) || (clientCount !== null && clientCount > 250)) {
      return buildResult({
        label: 'EasyGST Professional',
        product: 'EasyGST',
        includedModules: ['EasyGST'],
        clientLimit: 'Check live terms for Professional capacity',
        basePriceInr: 8000,
        sourceIds: ['EC-140', 'EC-142'],
      });
    }
  }

  // EasyOFFICE tier & bundle pricing (EC-137, EC-138, EC-139, EC-142)
  if (hasEasyOffice) {
    // 100-client Light tier (EC-139)
    if (/\blight\b/i.test(q) || (clientCount !== null && clientCount <= 100)) {
      if (hasTds && !hasAudit && !hasCma) {
        return buildResult({
          label: 'EasyOFFICE Light (IT + eTDS)',
          product: 'EasyOFFICE',
          includedModules: ['Income Tax (EasyTAX)', 'eTDS (EasyTDS)'],
          clientLimit: 'Up to 100 assessees',
          basePriceInr: 5900,
          sourceIds: ['EC-139', 'EC-142'],
        });
      }
      if (hasIncomeTax && !hasTds && !hasAudit && !hasCma) {
        return buildResult({
          label: 'EasyOFFICE Light (IT only)',
          product: 'EasyOFFICE',
          includedModules: ['Income Tax (EasyTAX)'],
          clientLimit: 'Up to 100 assessees',
          basePriceInr: 3900,
          sourceIds: ['EC-139', 'EC-142'],
        });
      }
    }

    // 250-client Popular tier (EC-139): matches e.g. "200 clients requiring Income Tax, TDS and Audit"
    if (/\bpopular\b/i.test(q) || (clientCount !== null && clientCount > 100 && clientCount <= 250)) {
      const modules = ['Income Tax (EasyTAX)', 'eTDS (EasyTDS)'];
      if (hasAudit) modules.push('Audit (EasyAudit)');
      else if (hasCma) modules.push('CMA (EasyCMA)');
      else modules.push('Audit (EasyAudit) or CMA (EasyCMA)');
      return buildResult({
        label: 'EasyOFFICE Popular',
        product: 'EasyOFFICE',
        includedModules: modules,
        clientLimit: 'Up to 250 assessees (client records, not LAN users)',
        basePriceInr: 8900,
        sourceIds: ['EC-139', 'EC-142'],
      });
    }

    // Full 4-module bundle (EC-137)
    if (/\bfull\b|\bcomplete\b|\ball\b|\b4[\s-]?module\b|\bfour[\s-]?module\b/i.test(q) || (hasIncomeTax && hasTds && hasAudit && hasCma)) {
      return buildResult({
        label: 'EasyOFFICE Full 4-Module Bundle',
        product: 'EasyOFFICE',
        includedModules: ['Income Tax (EasyTAX)', 'eTDS (EasyTDS)', 'Audit (EasyAudit)', 'CMA (EasyCMA)'],
        clientLimit: 'Standard full package (recheck checkout for assessee cap)',
        basePriceInr: 14000,
        sourceIds: ['EC-137', 'EC-142'],
      });
    }

    // 3-module bundle without CMA (EC-137)
    if (/\b3[\s-]?module\b|\bthree[\s-]?module\b/i.test(q) || (hasIncomeTax && hasTds && hasAudit && !hasCma)) {
      return buildResult({
        label: 'EasyOFFICE 3-Module Bundle (without CMA)',
        product: 'EasyOFFICE',
        includedModules: ['Income Tax (EasyTAX)', 'eTDS (EasyTDS)', 'Audit (EasyAudit)'],
        clientLimit: 'Standard 3-module package',
        basePriceInr: 11900,
        sourceIds: ['EC-137', 'EC-142'],
      });
    }

    // 2-module IT + eTDS or IT + Audit (EC-137)
    if (hasIncomeTax && (hasTds || hasAudit) && !hasCma && !(hasTds && hasAudit)) {
      return buildResult({
        label: hasTds ? 'EasyOFFICE (Income Tax + eTDS)' : 'EasyOFFICE (Income Tax + Audit)',
        product: 'EasyOFFICE',
        includedModules: hasTds ? ['Income Tax (EasyTAX)', 'eTDS (EasyTDS)'] : ['Income Tax (EasyTAX)', 'Audit (EasyAudit)'],
        clientLimit: 'Standard 2-module package',
        basePriceInr: 7900,
        sourceIds: ['EC-137', 'EC-142'],
      });
    }

    // Single module regular prices (EC-138)
    if (hasCma && !hasIncomeTax && !hasTds && !hasAudit) {
      return buildResult({
        label: 'EasyCMA Single Module',
        product: 'EasyOFFICE',
        includedModules: ['CMA (EasyCMA)'],
        clientLimit: 'Single user',
        basePriceInr: 3900,
        sourceIds: ['EC-138', 'EC-142'],
      });
    }
    if ((hasIncomeTax || hasTds || hasAudit) && !hasCma && [hasIncomeTax, hasTds, hasAudit].filter(Boolean).length === 1) {
      const mod = hasIncomeTax ? 'Income Tax (EasyTAX)' : hasTds ? 'eTDS (EasyTDS)' : 'Audit with Balance Sheet (EasyAudit)';
      return buildResult({
        label: `${mod} Single Module`,
        product: 'EasyOFFICE',
        includedModules: [mod],
        clientLimit: 'Single user (regular table; 100-client IT option is ₹3,900)',
        basePriceInr: 5900,
        sourceIds: ['EC-138', 'EC-142'],
      });
    }
  }

  return null;
}

