'use client';

import React, { useState } from 'react';
import { Calculator, Package, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

type TabId = 'accounting' | 'inventory' | 'taxation' | 'gst';

const TABS: Array<{ id: TabId; label: string; icon: React.ElementType }> = [
  { id: 'accounting', label: 'Accounting', icon: Calculator },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'taxation', label: 'Taxation (ITR)', icon: FileText },
  { id: 'gst', label: 'GST Reconciliation', icon: CheckCircle2 },
];

export function InteractiveShowcase() {
  const [active, setActive] = useState<TabId>('gst');

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F5F8FC] px-4 py-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Interactive product showcase tabs">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isSelected = active === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActive(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#091B36] text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
        <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
          Illustrative Preview · Fictional Data
        </span>
      </div>

      <div className="p-5 sm:p-6">
        {active === 'accounting' && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 p-4">
                <div className="text-xs text-slate-500">Receivables (Sample)</div>
                <div className="mt-1 text-xl font-bold text-[#091B36]">₹14,82,400</div>
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                <div className="text-xs text-slate-500">Payables (Sample)</div>
                <div className="mt-1 text-xl font-bold text-[#091B36]">₹6,35,900</div>
              </div>
              <div className="rounded-lg border border-slate-200 p-4">
                <div className="text-xs text-slate-500">Cash & Bank Balance</div>
                <div className="mt-1 text-xl font-bold text-[#16A34A]">₹9,18,250</div>
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Voucher #</th>
                    <th className="px-4 py-2.5 font-semibold">Party Name (Fictional)</th>
                    <th className="px-4 py-2.5 font-semibold">Type</th>
                    <th className="px-4 py-2.5 text-right font-semibold">Amount</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="px-4 py-2.5 font-mono">ACC-26-104</td><td className="px-4 py-2.5">Navkar Textiles LLP</td><td className="px-4 py-2.5">Sales Invoice</td><td className="px-4 py-2.5 text-right font-medium">₹89,250.00</td><td className="px-4 py-2.5 text-[#16A34A] font-medium">Cleared</td></tr>
                  <tr><td className="px-4 py-2.5 font-mono">ACC-26-105</td><td className="px-4 py-2.5">Shreeji Polymers Pvt Ltd</td><td className="px-4 py-2.5">Purchase Bill</td><td className="px-4 py-2.5 text-right font-medium">₹1,41,600.00</td><td className="px-4 py-2.5 text-amber-700 font-medium">Due in 7 days</td></tr>
                  <tr><td className="px-4 py-2.5 font-mono">ACC-26-106</td><td className="px-4 py-2.5">Apex Engineering Works</td><td className="px-4 py-2.5">Receipt</td><td className="px-4 py-2.5 text-right font-medium">₹61,360.00</td><td className="px-4 py-2.5 text-[#16A34A] font-medium">Reconciled</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {active === 'inventory' && (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">SKU</th>
                  <th className="px-4 py-2.5 font-semibold">Item (EasyACC Sample)</th>
                  <th className="px-4 py-2.5 font-semibold">Category</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Closing Stock</th>
                  <th className="px-4 py-2.5 font-semibold">Reorder Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="px-4 py-2.5 font-mono">TEX-402</td><td className="px-4 py-2.5">Cotton Grey Fabric (Roll)</td><td className="px-4 py-2.5">Textile</td><td className="px-4 py-2.5 text-right font-medium">142 Rolls</td><td className="px-4 py-2.5 text-[#16A34A] font-medium">Healthy</td></tr>
                <tr><td className="px-4 py-2.5 font-mono">ENG-118</td><td className="px-4 py-2.5">Machined Bearing Assembly</td><td className="px-4 py-2.5">Engineering</td><td className="px-4 py-2.5 text-right font-medium">18 Units</td><td className="px-4 py-2.5 text-amber-700 font-medium">Low Stock</td></tr>
                <tr><td className="px-4 py-2.5 font-mono">PKG-090</td><td className="px-4 py-2.5">Corrugated Export Box</td><td className="px-4 py-2.5">Packaging</td><td className="px-4 py-2.5 text-right font-medium">860 Pcs</td><td className="px-4 py-2.5 text-[#16A34A] font-medium">Healthy</td></tr>
              </tbody>
            </table>
          </div>
        )}

        {active === 'taxation' && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">EasyTAX Sample Computation</div>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between"><dt className="text-slate-600">Gross Total Income</dt><dd className="font-semibold text-[#091B36]">₹18,50,000</dd></div>
                <div className="flex justify-between"><dt className="text-slate-600">Chapter VIA Deductions</dt><dd className="font-semibold text-[#091B36]">₹2,00,000</dd></div>
                <div className="flex justify-between"><dt className="text-slate-600">TDS / Advance Tax Credit</dt><dd className="font-semibold text-[#16A34A]">₹1,85,000</dd></div>
                <div className="flex justify-between border-t border-slate-100 pt-2"><dt className="font-semibold text-[#091B36]">JSON Status</dt><dd className="font-semibold text-[#2563EB]">Validated (Demo)</dd></div>
              </dl>
            </div>
            <div className="rounded-lg border border-slate-200 bg-[#F5F8FC] p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Supported Compliance Forms</div>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                <li>• Income Tax: All ITR forms with AIS / TIS / 26AS import</li>
                <li>• eTDS / eTCS: Forms 24Q, 26Q, 27Q, 27EQ, 24G</li>
                <li>• Certificates: Form 16, 16A & 27D</li>
                <li>• Audit: Company, Tax & Trust Audit, Schedule III, CARO</li>
              </ul>
            </div>
          </div>
        )}

        {active === 'gst' && (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/50 p-3.5">
                <div><div className="text-xs text-emerald-800">Matched Invoices</div><div className="text-lg font-bold text-emerald-900">3</div></div>
                <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50/50 p-3.5">
                <div><div className="text-xs text-amber-800">Amount Mismatch</div><div className="text-lg font-bold text-amber-900">1</div></div>
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50/50 p-3.5">
                <div><div className="text-xs text-red-800">Missing / Duplicate</div><div className="text-lg font-bold text-red-900">2</div></div>
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Invoice #</th>
                    <th className="px-4 py-2.5 font-semibold">Supplier (Fictional)</th>
                    <th className="px-4 py-2.5 text-right font-semibold">Books Total</th>
                    <th className="px-4 py-2.5 text-right font-semibold">GSTR-2B Total</th>
                    <th className="px-4 py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="px-4 py-2.5 font-mono">INV-2026-101</td><td className="px-4 py-2.5">Shreeji Polymers Pvt Ltd</td><td className="px-4 py-2.5 text-right">₹1,41,600</td><td className="px-4 py-2.5 text-right">₹1,41,600</td><td className="px-4 py-2.5 font-medium text-[#16A34A]">Matched</td></tr>
                  <tr><td className="px-4 py-2.5 font-mono">APE-882</td><td className="px-4 py-2.5">Apex Precision Engg.</td><td className="px-4 py-2.5 text-right">₹63,720</td><td className="px-4 py-2.5 text-right">₹61,360</td><td className="px-4 py-2.5 font-medium text-amber-700">Mismatch (₹2,360)</td></tr>
                  <tr><td className="px-4 py-2.5 font-mono">VLC-1904</td><td className="px-4 py-2.5">Vardhman Logistics Co</td><td className="px-4 py-2.5 text-right">₹37,760</td><td className="px-4 py-2.5 text-right">—</td><td className="px-4 py-2.5 font-medium text-red-700">Missing in Portal</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

