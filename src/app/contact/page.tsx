'use client';

import React, { useState } from 'react';
import { z } from 'zod';
import { MapPin, Phone, Mail, CheckCircle2, Info } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/products';

const DemoFormSchema = z.object({
  fullName: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  organization: z.string().min(2, 'Please enter your firm or business name'),
  product: z.enum(['EasyOFFICE', 'EasyGST', 'EasyACC', 'Full Suite']),
  message: z.string().min(10, 'Please describe your requirement (at least 10 characters)'),
});

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    organization: '',
    product: 'EasyOFFICE',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = DemoFormSchema.safeParse(form);
    if (!res.success) {
      const next: Record<string, string> = {};
      res.error.issues.forEach((iss) => {
        if (iss.path[0]) next[String(iss.path[0])] = iss.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">Contact & Demo</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">Request a Demonstration</h1>
        <p className="mt-3 text-sm text-[#475467]">
          This form operates strictly in <strong>demonstration mode</strong>. No data is transmitted to Electrocom, emailed, or stored on any server.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {submitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8">
              <CheckCircle2 className="h-8 w-8 text-[#16A34A]" />
              <h2 className="mt-4 text-xl font-bold text-[#091B36]">Demo Validation Successful</h2>
              <p className="mt-2 text-sm text-emerald-900">
                All fields passed Zod schema validation. Because this is an independent interview prototype, your enquiry was <strong>not sent</strong> anywhere.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ fullName: '', email: '', organization: '', product: 'EasyOFFICE', message: '' });
                }}
                className="mt-5 rounded-lg bg-[#091B36] px-4 py-2 text-xs font-semibold text-white"
              >
                Reset Demo Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6" noValidate>
              <div className="flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Demonstration mode only — submissions are validated locally and never sent externally.</span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">Firm / Business Name *</label>
                  <input
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.organization && <p className="mt-1 text-xs text-red-600">{errors.organization}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700">Product of Interest</label>
                  <select
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="EasyOFFICE">EasyOFFICE Suite</option>
                    <option value="EasyGST">EasyGST</option>
                    <option value="EasyACC">EasyACC</option>
                    <option value="Full Suite">Full Suite</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Message *</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="rounded-lg bg-[#091B36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#102A4F]"
              >
                Validate Demo Request
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-[#F5F8FC] p-6">
            <h2 className="text-sm font-bold text-[#091B36]">Verified Office Details</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <p className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" /> {COMPANY_INFO.address}</p>
              <p className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-[#2563EB]" /> {COMPANY_INFO.phones.join(' | ')}</p>
              <p className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0 text-[#2563EB]" /> {COMPANY_INFO.emails.software}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

