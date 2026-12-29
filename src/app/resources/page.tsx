import React from 'react';
import { Download, ExternalLink, BookOpen } from 'lucide-react';
import { VideoWalkthrough } from '@/components/VideoWalkthrough';

const RELEASES = [
  { product: 'EasyOFFICE — Complete Taxation Software', version: '26.E.09', date: '10-12-2026', lan: 'Yes (LAN update)', source: 'https://www.easyofficesoftware.com/downloads' },
  { product: 'EasyGST — GST Return Filing Software', version: '26.G.03', date: '21-12-2026', lan: 'Yes (LAN update)', source: 'https://www.easyofficesoftware.com/downloads' },
  { product: 'EasyAudit — Audit e-Filing Module', version: 'A.26.05', date: '28-09-2026', lan: 'Yes (LAN update)', source: 'https://www.easyofficesoftware.com/downloads' },
];

const GUIDES = [
  { title: 'Activation Guide', desc: 'Process to purchase, submit GSTIN/payment receipt, and activate your license.', url: 'https://www.easyofficesoftware.com/activation-guide' },
  { title: 'LAN Purchase Guide', desc: 'Steps to add multi-user LAN connections to an existing Electrocom product.', url: 'https://www.easyofficesoftware.com/lanpurchase_guide' },
  { title: 'Renewal Guide (AY/FY 2026-27)', desc: 'Auto-fetched renewal order workflow for existing customers.', url: 'https://www.easyofficesoftware.com/software_renewable_purchase_guide' },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Resources & Releases</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">Downloads, Versions & Guides</h1>
        <p className="mt-3 text-sm text-[#475467]">
          Release versions below are extracted directly from the archived <code>downloads.html</code> page. This concept site does not redistribute executable installers.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-[#F5F8FC] text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Software</th>
              <th className="px-5 py-3.5 font-semibold">Archived Version</th>
              <th className="px-5 py-3.5 font-semibold">Update Date</th>
              <th className="px-5 py-3.5 font-semibold">LAN Build</th>
              <th className="px-5 py-3.5 font-semibold">Official Page</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {RELEASES.map((r) => (
              <tr key={r.version}>
                <td className="px-5 py-3.5 font-medium text-[#091B36] flex items-center gap-2">
                  <Download className="h-4 w-4 text-[#2563EB]" /> {r.product}
                </td>
                <td className="px-5 py-3.5 font-mono text-xs">{r.version}</td>
                <td className="px-5 py-3.5 text-xs text-slate-600">{r.date}</td>
                <td className="px-5 py-3.5 text-xs text-[#16A34A] font-medium">{r.lan}</td>
                <td className="px-5 py-3.5">
                  <a href={r.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline">
                    View <ExternalLink className="h-3 w-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#091B36]">Official Setup & Licensing Guides</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {GUIDES.map((g) => (
            <a
              key={g.title}
              href={g.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#2563EB]/40"
            >
              <BookOpen className="h-5 w-5 text-[#2563EB]" />
              <h3 className="mt-3 text-sm font-bold text-[#091B36]">{g.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{g.desc}</p>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold text-[#091B36]">Product Overview Walkthrough</h2>
        <VideoWalkthrough />
      </div>
    </div>
  );
}

