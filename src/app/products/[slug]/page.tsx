import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, ArrowLeft, ExternalLink, Bot } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.id }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.id === slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#091B36]">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to all products
      </Link>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F5F8FC] p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#091B36] px-2.5 py-1 text-xs font-semibold text-white">{product.type}</span>
          {product.version && (
            <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs text-slate-700">
              Latest Archived Version: {product.version} ({product.updatedAt})
            </span>
          )}
          <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-600">
            Pricing: {product.pricingStatus}
          </span>
        </div>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#091B36]">{product.name}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475467]">{product.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-[#091B36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#102A4F]"
          >
            Request Demo (Concept)
          </Link>
          <Link
            href="/ai-assistant"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#091B36] hover:bg-slate-50"
          >
            <Bot className="h-4 w-4 text-[#2563EB]" /> Ask AI about {product.name}
          </Link>
          <a
            href={product.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#2563EB]"
          >
            Official Source <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-[#091B36]">Verified Capabilities</h2>
          <ul className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          {product.modules && (
            <div className="mt-10">
              <h2 className="text-xl font-bold text-[#091B36]">Bundled EasyOFFICE Modules</h2>
              <p className="mt-1 text-sm text-[#475467]">
                These are integrated modules inside the EasyOFFICE suite (not separate standalone flagships).
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {product.modules.map((m) => (
                  <div key={m.id} className="rounded-xl border border-slate-200 bg-white p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#091B36]">{m.name}</h3>
                      {m.version && <span className="font-mono text-[11px] text-slate-500">v{m.version}</span>}
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#2563EB]">{m.shortDesc}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                      {m.features.map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Target Customers</h3>
            <ul className="mt-3 space-y-1.5 text-sm font-medium text-[#091B36]">
              {product.targetCustomers.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Deployment Status</h3>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-600">LAN Multi-user</dt>
                <dd className="font-semibold text-[#091B36]">{product.lanSupported ? 'Confirmed' : 'Not confirmed'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Cloud / SaaS Hosting</dt>
                <dd className="font-semibold text-amber-700">{product.cloudStatus}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Public Price Table</dt>
                <dd className="font-semibold text-slate-700">{product.pricingStatus}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

