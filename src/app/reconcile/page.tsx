'use client';

import React, { useMemo, useState } from 'react';
import {
  SAMPLE_BOOKS_INVOICES,
  SAMPLE_PORTAL_INVOICES,
  reconcileInvoices,
  formatINRFromPaise,
  ReconciliationStatus,
} from '@/lib/reconcile';
import { Download, RotateCcw, Search, CheckCircle2, AlertTriangle, CopyX, FileWarning } from 'lucide-react';

const STATUS_META: Record<ReconciliationStatus, { label: string; className: string; icon: React.ElementType }> = {
  matched: { label: 'Matched', className: 'bg-emerald-50 text-[#16A34A] border-emerald-200', icon: CheckCircle2 },
  amount_mismatch: { label: 'Amount Mismatch', className: 'bg-amber-50 text-amber-800 border-amber-200', icon: AlertTriangle },
  missing_in_portal: { label: 'Missing in GSTR-2B', className: 'bg-red-50 text-red-700 border-red-200', icon: FileWarning },
  missing_in_books: { label: 'Missing in Books', className: 'bg-blue-50 text-[#2563EB] border-blue-200', icon: FileWarning },
  duplicate: { label: 'Duplicate Key', className: 'bg-purple-50 text-purple-800 border-purple-200', icon: CopyX },
};

export default function ReconcilePage() {
  const [loaded, setLoaded] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | ReconciliationStatus>('all');

  const result = useMemo(() => {
    if (!loaded) return { rows: [], summary: null };
    return reconcileInvoices(SAMPLE_BOOKS_INVOICES, SAMPLE_PORTAL_INVOICES);
  }, [loaded]);

  const filteredRows = result.rows.filter((r) => {
    const statusOk = filter === 'all' || r.status === filter;
    const q = search.trim().toLowerCase();
    const textOk =
      !q ||
      r.supplierName.toLowerCase().includes(q) ||
      r.supplierGstin.toLowerCase().includes(q) ||
      r.invoiceNumber.toLowerCase().includes(q);
    return statusOk && textOk;
  });

  function exportCsv() {
    const headers = ['Status', 'GSTIN', 'Supplier', 'Invoice No', 'FY', 'Books Total (INR)', 'Portal Total (INR)', 'Difference (INR)', 'Note'];
    const lines = filteredRows.map((r) => [
      STATUS_META[r.status].label,
      r.supplierGstin,
      `"${r.supplierName}"`,
      r.invoiceNumber,
      r.financialYear,
      r.books ? (r.books.totalPaise / 100).toFixed(2) : '',
      r.portal ? (r.portal.totalPaise / 100).toFixed(2) : '',
      (r.differencePaise / 100).toFixed(2),
      `"${r.note}"`,
    ].join(','));
    const blob = new Blob([[headers.join(','), ...lines].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gst-reconciliation-demo.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Illustrative Prototype · Integer Paise Math</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">GST Reconciliation Lab</h1>
          <p className="mt-2 text-sm text-[#475467]">
            Matches fictional purchase register invoices against fictional GSTR-2B portal records using deterministic TypeScript composite keys (<code>GSTIN | Invoice# | FY</code>). Zero floating-point error and zero AI math.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="rounded-lg bg-[#091B36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102A4F]"
          >
            Load Sample Data
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={!loaded}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => { setLoaded(false); setSearch(''); setFilter('all'); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {result.summary && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Matched</div>
            <div className="mt-1 text-2xl font-bold text-[#16A34A]">{result.summary.matchedCount}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Amount Mismatches</div>
            <div className="mt-1 text-2xl font-bold text-amber-700">{result.summary.mismatchCount}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Missing (Books / 2B)</div>
            <div className="mt-1 text-2xl font-bold text-red-700">
              {result.summary.missingInBooksCount + result.summary.missingInPortalCount}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs text-slate-500">Duplicate Keys</div>
            <div className="mt-1 text-2xl font-bold text-purple-800">{result.summary.duplicateCount}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-[#F5F8FC] p-4">
            <div className="text-xs text-slate-600">At-Risk ITC (GST)</div>
            <div className="mt-1 text-xl font-bold text-[#091B36]">{formatINRFromPaise(result.summary.atRiskItcPaise)}</div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by supplier, GSTIN, or invoice number…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as 'all' | ReconciliationStatus)}
          aria-label="Filter reconciliation status"
          className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700"
        >
          <option value="all">All statuses</option>
          <option value="matched">Matched</option>
          <option value="amount_mismatch">Amount Mismatch</option>
          <option value="missing_in_portal">Missing in GSTR-2B</option>
          <option value="missing_in_books">Missing in Books</option>
          <option value="duplicate">Duplicate Key</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[780px] text-left text-xs">
          <thead className="border-b border-slate-200 bg-[#F5F8FC] text-slate-600">
            <tr>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Supplier & GSTIN</th>
              <th className="px-4 py-3 font-semibold">Invoice #</th>
              <th className="px-4 py-3 text-right font-semibold">Books Total</th>
              <th className="px-4 py-3 text-right font-semibold">GSTR-2B Total</th>
              <th className="px-4 py-3 text-right font-semibold">Difference</th>
              <th className="px-4 py-3 font-semibold">Analysis Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredRows.map((r) => {
              const meta = STATUS_META[r.status];
              return (
                <tr key={r.key} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded border px-2 py-0.5 text-[11px] font-semibold ${meta.className}`}>
                      {meta.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#091B36]">{r.supplierName}</div>
                    <div className="font-mono text-[11px] text-slate-500">{r.supplierGstin}</div>
                  </td>
                  <td className="px-4 py-3 font-mono">{r.invoiceNumber}</td>
                  <td className="px-4 py-3 text-right font-medium">{r.books ? formatINRFromPaise(r.books.totalPaise) : '—'}</td>
                  <td className="px-4 py-3 text-right font-medium">{r.portal ? formatINRFromPaise(r.portal.totalPaise) : '—'}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">{formatINRFromPaise(r.differencePaise)}</td>
                  <td className="px-4 py-3 text-slate-600">{r.note}</td>
                </tr>
              );
            })}
            {!loaded && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-sm text-slate-500">
                  Demo reset. Click <strong>Load Sample Data</strong> to run reconciliation.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

