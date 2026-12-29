/**
 * Deterministic GST Reconciliation Engine (Integer Paise arithmetic)
 * Zero floating-point drift. Zero AI calculation.
 */

export interface InvoiceRecord {
  id: string;
  supplierGstin: string;
  supplierName: string;
  invoiceNumber: string;
  financialYear: string;
  invoiceDate: string;
  taxablePaise: number;
  gstPaise: number;
  totalPaise: number;
  source: 'books' | 'portal';
}

export type ReconciliationStatus = 'matched' | 'amount_mismatch' | 'missing_in_portal' | 'missing_in_books' | 'duplicate';

export interface ReconciliationResultRow {
  key: string;
  status: ReconciliationStatus;
  supplierGstin: string;
  supplierName: string;
  invoiceNumber: string;
  financialYear: string;
  books?: InvoiceRecord;
  portal?: InvoiceRecord;
  differencePaise: number;
  note: string;
}

export interface ReconciliationSummary {
  totalBooks: number;
  totalPortal: number;
  matchedCount: number;
  mismatchCount: number;
  missingInPortalCount: number;
  missingInBooksCount: number;
  duplicateCount: number;
  matchedValuePaise: number;
  atRiskItcPaise: number;
}

export function formatINRFromPaise(paise: number): string {
  const rupees = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rupees);
}

export function compositeKey(r: Pick<InvoiceRecord, 'supplierGstin' | 'invoiceNumber' | 'financialYear'>): string {
  return `${r.supplierGstin.trim().toUpperCase()}|${r.invoiceNumber.trim().toUpperCase()}|${r.financialYear.trim().toUpperCase()}`;
}

export function reconcileInvoices(books: InvoiceRecord[], portal: InvoiceRecord[]): {
  rows: ReconciliationResultRow[];
  summary: ReconciliationSummary;
} {
  const rows: ReconciliationResultRow[] = [];
  const booksByKey = new Map<string, InvoiceRecord[]>();
  const portalByKey = new Map<string, InvoiceRecord[]>();

  for (const b of books) {
    const k = compositeKey(b);
    const list = booksByKey.get(k) || [];
    list.push(b);
    booksByKey.set(k, list);
  }

  for (const p of portal) {
    const k = compositeKey(p);
    const list = portalByKey.get(k) || [];
    list.push(p);
    portalByKey.set(k, list);
  }

  const allKeys = new Set([...booksByKey.keys(), ...portalByKey.keys()]);

  let matchedCount = 0;
  let mismatchCount = 0;
  let missingInPortalCount = 0;
  let missingInBooksCount = 0;
  let duplicateCount = 0;
  let matchedValuePaise = 0;
  let atRiskItcPaise = 0;

  for (const key of allKeys) {
    const bList = booksByKey.get(key) || [];
    const pList = portalByKey.get(key) || [];

    if (bList.length > 1 || pList.length > 1) {
      duplicateCount += 1;
      const sample = bList[0] || pList[0];
      rows.push({
        key,
        status: 'duplicate',
        supplierGstin: sample.supplierGstin,
        supplierName: sample.supplierName,
        invoiceNumber: sample.invoiceNumber,
        financialYear: sample.financialYear,
        books: bList[0],
        portal: pList[0],
        differencePaise: (bList[0]?.totalPaise || 0) - (pList[0]?.totalPaise || 0),
        note: `Duplicate composite key detected (${bList.length} in books, ${pList.length} in portal). Review before claiming ITC.`,
      });
      atRiskItcPaise += bList[0]?.gstPaise || pList[0]?.gstPaise || 0;
      continue;
    }

    const b = bList[0];
    const p = pList[0];

    if (b && p) {
      const diff = b.totalPaise - p.totalPaise;
      if (diff === 0 && b.gstPaise === p.gstPaise) {
        matchedCount += 1;
        matchedValuePaise += b.totalPaise;
        rows.push({
          key,
          status: 'matched',
          supplierGstin: b.supplierGstin,
          supplierName: b.supplierName,
          invoiceNumber: b.invoiceNumber,
          financialYear: b.financialYear,
          books: b,
          portal: p,
          differencePaise: 0,
          note: 'Exact composite key & tax amount match.',
        });
      } else {
        mismatchCount += 1;
        atRiskItcPaise += Math.abs(b.gstPaise - p.gstPaise);
        rows.push({
          key,
          status: 'amount_mismatch',
          supplierGstin: b.supplierGstin,
          supplierName: b.supplierName,
          invoiceNumber: b.invoiceNumber,
          financialYear: b.financialYear,
          books: b,
          portal: p,
          differencePaise: diff,
          note: `Total differs by ${formatINRFromPaise(Math.abs(diff))} (${diff > 0 ? 'higher in books' : 'higher in portal'}).`,
        });
      }
    } else if (b && !p) {
      missingInPortalCount += 1;
      atRiskItcPaise += b.gstPaise;
      rows.push({
        key,
        status: 'missing_in_portal',
        supplierGstin: b.supplierGstin,
        supplierName: b.supplierName,
        invoiceNumber: b.invoiceNumber,
        financialYear: b.financialYear,
        books: b,
        differencePaise: b.totalPaise,
        note: 'Present in purchase books but not filed in GSTR-2B portal.',
      });
    } else if (!b && p) {
      missingInBooksCount += 1;
      rows.push({
        key,
        status: 'missing_in_books',
        supplierGstin: p.supplierGstin,
        supplierName: p.supplierName,
        invoiceNumber: p.invoiceNumber,
        financialYear: p.financialYear,
        portal: p,
        differencePaise: -p.totalPaise,
        note: 'Visible in GSTR-2B portal but missing from purchase register.',
      });
    }
  }

  return {
    rows,
    summary: {
      totalBooks: books.length,
      totalPortal: portal.length,
      matchedCount,
      mismatchCount,
      missingInPortalCount,
      missingInBooksCount,
      duplicateCount,
      matchedValuePaise,
      atRiskItcPaise,
    },
  };
}

export const SAMPLE_BOOKS_INVOICES: InvoiceRecord[] = [
  { id: 'b1', supplierGstin: '24AAACS1234F1Z5', supplierName: 'Shreeji Polymers Pvt Ltd', invoiceNumber: 'INV-2026-101', financialYear: '2026-27', invoiceDate: '2026-10-04', taxablePaise: 12000000, gstPaise: 2160000, totalPaise: 14160000, source: 'books' },
  { id: 'b2', supplierGstin: '24AABCT5678G1Z2', supplierName: 'Navkar Textiles LLP', invoiceNumber: 'NT/26-27/044', financialYear: '2026-27', invoiceDate: '2026-10-09', taxablePaise: 8500000, gstPaise: 425000, totalPaise: 8925000, source: 'books' },
  { id: 'b3', supplierGstin: '27AADCE9988K1Z1', supplierName: 'Apex Precision Engineering', invoiceNumber: 'APE-882', financialYear: '2026-27', invoiceDate: '2026-10-12', taxablePaise: 5400000, gstPaise: 972000, totalPaise: 6372000, source: 'books' },
  { id: 'b4', supplierGstin: '24AAECV4411M1Z9', supplierName: 'Vardhman Logistics Co', invoiceNumber: 'VLC-1904', financialYear: '2026-27', invoiceDate: '2026-10-15', taxablePaise: 3200000, gstPaise: 576000, totalPaise: 3776000, source: 'books' },
  { id: 'b5', supplierGstin: '24AAKCS2200P1Z3', supplierName: 'Kiran Packaging Industries', invoiceNumber: 'KPI-311', financialYear: '2026-27', invoiceDate: '2026-10-18', taxablePaise: 4100000, gstPaise: 738000, totalPaise: 4838000, source: 'books' },
  { id: 'b6', supplierGstin: '24AAKCS2200P1Z3', supplierName: 'Kiran Packaging Industries', invoiceNumber: 'KPI-311', financialYear: '2026-27', invoiceDate: '2026-10-18', taxablePaise: 4100000, gstPaise: 738000, totalPaise: 4838000, source: 'books' },
  { id: 'b7', supplierGstin: '24AAFCM7721Q1Z7', supplierName: 'Metro Office Supplies', invoiceNumber: 'MOS-071', financialYear: '2026-27', invoiceDate: '2026-10-21', taxablePaise: 1500000, gstPaise: 270000, totalPaise: 1770000, source: 'books' },
];

export const SAMPLE_PORTAL_INVOICES: InvoiceRecord[] = [
  { id: 'p1', supplierGstin: '24AAACS1234F1Z5', supplierName: 'Shreeji Polymers Pvt Ltd', invoiceNumber: 'INV-2026-101', financialYear: '2026-27', invoiceDate: '2026-10-04', taxablePaise: 12000000, gstPaise: 2160000, totalPaise: 14160000, source: 'portal' },
  { id: 'p2', supplierGstin: '24AABCT5678G1Z2', supplierName: 'Navkar Textiles LLP', invoiceNumber: 'NT/26-27/044', financialYear: '2026-27', invoiceDate: '2026-10-09', taxablePaise: 8500000, gstPaise: 425000, totalPaise: 8925000, source: 'portal' },
  { id: 'p3', supplierGstin: '27AADCE9988K1Z1', supplierName: 'Apex Precision Engineering', invoiceNumber: 'APE-882', financialYear: '2026-27', invoiceDate: '2026-10-12', taxablePaise: 5200000, gstPaise: 936000, totalPaise: 6136000, source: 'portal' },
  { id: 'p4', supplierGstin: '24AAKCS2200P1Z3', supplierName: 'Kiran Packaging Industries', invoiceNumber: 'KPI-311', financialYear: '2026-27', invoiceDate: '2026-10-18', taxablePaise: 4100000, gstPaise: 738000, totalPaise: 4838000, source: 'portal' },
  { id: 'p5', supplierGstin: '24AAHCS9012R1Z8', supplierName: 'Sabarmati IT Solutions', invoiceNumber: 'SIT-502', financialYear: '2026-27', invoiceDate: '2026-10-22', taxablePaise: 2800000, gstPaise: 504000, totalPaise: 3304000, source: 'portal' },
  { id: 'p6', supplierGstin: '24AAFCM7721Q1Z7', supplierName: 'Metro Office Supplies', invoiceNumber: 'MOS-071', financialYear: '2026-27', invoiceDate: '2026-10-21', taxablePaise: 1500000, gstPaise: 270000, totalPaise: 1770000, source: 'portal' },
];

