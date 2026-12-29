import React from 'react';
import { COMPARISON_MATRIX } from '@/lib/products';
import { RecommendationWizard } from '@/components/RecommendationWizard';

function StatusPill({ value }: { value: string }) {
  if (value === 'Yes') {
    return <span className="inline-flex rounded bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-[#16A34A]">Yes</span>;
  }
  if (value === 'Module') {
    return <span className="inline-flex rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-[#2563EB]">Module</span>;
  }
  return <span className="inline-flex rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">Not confirmed</span>;
}

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Verified Feature Matrix</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">Compare Electrocom Products</h1>
        <p className="mt-3 text-sm text-[#475467]">
          Only verified capabilities from the archived official websites are marked <strong>Yes</strong> or{' '}
          <strong>Module</strong>. Unverified items are explicitly labeled <strong>Not confirmed</strong>.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-[#F5F8FC] text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Feature</th>
              <th className="px-5 py-3.5 font-semibold">EasyOFFICE</th>
              <th className="px-5 py-3.5 font-semibold">EasyGST</th>
              <th className="px-5 py-3.5 font-semibold">EasyACC</th>
              <th className="px-5 py-3.5 font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMPARISON_MATRIX.map((row) => (
              <tr key={row.feature} className="hover:bg-slate-50/60">
                <td className="px-5 py-3.5 font-medium text-[#091B36]">{row.feature}</td>
                <td className="px-5 py-3.5"><StatusPill value={row.easyoffice} /></td>
                <td className="px-5 py-3.5"><StatusPill value={row.easygst} /></td>
                <td className="px-5 py-3.5"><StatusPill value={row.easyacc} /></td>
                <td className="px-5 py-3.5 text-xs text-slate-500">{row.notes || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <RecommendationWizard />
    </div>
  );
}

