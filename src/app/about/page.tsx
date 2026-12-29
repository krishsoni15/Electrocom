import React from 'react';
import { ShieldCheck, MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/products';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F5F8FC] px-3 py-1 text-xs font-semibold text-[#091B36]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
          {COMPANY_INFO.certification}
        </div>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#091B36]">About {COMPANY_INFO.name}</h1>
        <p className="mt-4 text-base leading-relaxed text-[#475467]">
          Electrocom Software Pvt. Ltd. is an Ahmedabad-based organization with over 15 years of experience in
          Software Development, Indian Taxation Software, Electronics Process Control Solutions, and Industrial Automation.
          Its taxation software brand promises <em>&ldquo;{COMPANY_INFO.motto}.&rdquo;</em>
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#091B36]">Taxation & Financial Software</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475467]">
            Primary focus of this independent redesign concept: <strong>EasyOFFICE</strong> (EasyTAX, EasyTDS, EasyAudit,
            EasyCMA), <strong>EasyGST</strong> for GST filing and GSTR-2A/2B reconciliation, and{' '}
            <strong>EasyACC</strong> for accounting, invoicing, and inventory management.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-[#091B36]">Industrial Automation Heritage</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475467]">
            As documented on <code>electrocom.in</code>, Electrocom also engineered electronics process control
            instruments including length counters, loom data monitors, data loggers, temperature controllers, and
            SCADA/HMI/PLC automation systems for textile, chemical, and manufacturing industries.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-[#F5F8FC] p-6">
        <h2 className="text-lg font-bold text-[#091B36]">Verified Headquarters</h2>
        <div className="mt-4 space-y-2.5 text-sm text-slate-700">
          <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" /> {COMPANY_INFO.address}</p>
          <p className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-[#2563EB]" /> {COMPANY_INFO.phones.join(' | ')}</p>
          <p className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0 text-[#2563EB]" /> {COMPANY_INFO.emails.software} (corporate: {COMPANY_INFO.emails.corporate})</p>
        </div>
      </div>
    </div>
  );
}

