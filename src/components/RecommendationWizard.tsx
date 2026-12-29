'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function RecommendationWizard() {
  const [role, setRole] = useState<'ca' | 'sme' | 'manufacturer'>('ca');
  const [needsGst, setNeedsGst] = useState(true);
  const [needsInventory, setNeedsInventory] = useState(false);
  const [needsItr, setNeedsItr] = useState(true);
  const [multiClient, setMultiClient] = useState(true);

  const recommendations: Array<{ name: string; href: string; reason: string }> = [];

  if (needsItr || role === 'ca' || multiClient) {
    recommendations.push({
      name: 'EasyOFFICE',
      href: '/products/easyoffice',
      reason: 'Best fit for multi-client taxation, ITR filing (EasyTAX), eTDS (EasyTDS), Audit (EasyAudit), and CMA (EasyCMA).',
    });
  }
  if (needsGst) {
    recommendations.push({
      name: 'EasyGST',
      href: '/products/easygst',
      reason: 'Covers GSTR-1/3B/4/CMP-08/7/9/9C filing plus GSTR-2A/2B reconciliation and ITC mismatch tracking.',
    });
  }
  if (needsInventory || role === 'sme' || role === 'manufacturer') {
    recommendations.push({
      name: 'EasyACC',
      href: '/products/easyacc',
      reason: 'Built for business accounting, billing, stock control, and Textile/Garment/Engineering modules.',
    });
  }

  return (
    <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-2">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[#091B36]">Deterministic Product Finder</h3>
        <p className="text-xs text-slate-600">
          Matches your requirements strictly against verified product capabilities. Works 100% offline.
        </p>

        <div>
          <label className="text-xs font-semibold text-slate-700">What type of business do you operate?</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {[
              { id: 'ca', label: 'CA / Tax Consultant' },
              { id: 'sme', label: 'Trader / SME' },
              { id: 'manufacturer', label: 'Manufacturing / Textile' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  const v = opt.id as 'ca' | 'sme' | 'manufacturer';
                  setRole(v);
                  if (v === 'ca') { setNeedsItr(true); setMultiClient(true); setNeedsInventory(false); }
                  else { setNeedsInventory(true); }
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  role === opt.id
                    ? 'border-[#091B36] bg-[#091B36] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[
            { label: 'Require GST return filing', val: needsGst, set: setNeedsGst },
            { label: 'Require inventory management', val: needsInventory, set: setNeedsInventory },
            { label: 'Require income tax (ITR)', val: needsItr, set: setNeedsItr },
            { label: 'Manage multiple clients', val: multiClient, set: setMultiClient },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F5F8FC]"
            >
              <input
                type="checkbox"
                checked={item.val}
                onChange={(e) => item.set(e.target.checked)}
                className="h-4 w-4 accent-[#2563EB]"
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl bg-[#F5F8FC] p-5">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
            Recommended Solutions ({recommendations.length})
          </div>
          <div className="mt-3 space-y-2.5">
            {recommendations.map((rec) => (
              <Link
                key={rec.name}
                href={rec.href}
                className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 transition-colors hover:border-[#2563EB]/40"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <div>
                    <div className="text-sm font-bold text-[#091B36]">{rec.name}</div>
                    <p className="mt-0.5 text-xs text-slate-600">{rec.reason}</p>
                  </div>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          Rule-based recommendation using verified Electrocom product specifications.
        </p>
      </div>
    </div>
  );
}

