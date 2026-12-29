import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Verified Product Suite</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">Electrocom Software Products</h1>
        <p className="mt-3 text-base text-[#475467]">
          Standalone flagship applications and secondary utilities catalogued from the official archived websites.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#F5F8FC] px-2.5 py-1 text-xs font-semibold text-[#091B36]">
                  {p.type}
                </span>
                {p.version && <span className="font-mono text-xs text-slate-500">v{p.version} ({p.updatedAt})</span>}
              </div>
              <h2 className="mt-4 text-2xl font-bold text-[#091B36]">{p.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475467]">{p.summary}</p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                {p.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <Link href={`/products/${p.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline">
                View full specifications <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-slate-500">{p.pricingStatus}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

