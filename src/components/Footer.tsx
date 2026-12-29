'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, ChevronRight, ArrowUp } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '@/lib/products';

const FOOTER_SOFTWARES = [
  { label: 'IncomeTax Software', href: '/products/easyoffice' },
  { label: 'TDS Software', href: '/products/easyoffice' },
  { label: 'Audit Software', href: '/products/easyoffice' },
  { label: 'CMA Software', href: '/products/easyoffice' },
  { label: 'Account Software (EasyACC)', href: '/products/easyacc' },
  { label: 'GST Software (EasyGST)', href: '/products/easygst' },
  { label: 'Portfolio Management Software', href: '/products/easyinvest' },
  { label: 'Automation Product', href: '/about' },
  { label: 'GST Reconciliation Lab', href: '/reconcile' },
];

const SECTORS = [
  'Finance',
  'Banking',
  'Manufacturing',
  'Service Sector',
  'Infrastructure',
  'Power',
  'Information Technology',
  'Retail',
  'Pharma Healthcare',
  'Other',
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-editorial w-full border-t border-slate-800 text-slate-300">
      <div className="mx-auto w-full max-w-[1600px] px-6 py-16 sm:px-10 lg:px-12">
        {/* Top 3-Column Row matching electrocom.in */}
        <div className="grid gap-12 md:grid-cols-3">
          {/* Contact Us */}
          <div className="space-y-4">
            <h3 className="inline-block border-b-2 border-[#F5B841] pb-1.5 text-sm font-bold tracking-wide text-white">
              Contact Us
            </h3>
            <div className="pt-1">
              <BrandLogo variant="dark" className="h-7" />
            </div>
            <div className="space-y-2.5 text-[13px] leading-relaxed text-slate-300">
              <p className="font-semibold text-[#F5B841]">[{COMPANY_INFO.certification}]</p>
              <p className="flex items-start gap-2.5 text-slate-300/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B841]" />
                <span>{COMPANY_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5B841]" />
                <a href="tel:+917927562400" className="transition-colors hover:text-[#F5B841]">
                  +91-079-27562400
                </a>
                <span className="text-slate-600">,</span>
                <a href="tel:+917935014600" className="transition-colors hover:text-[#F5B841]">
                  35014600
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F5B841]" />
                <a
                  href={`mailto:${COMPANY_INFO.emails.corporate}`}
                  className="transition-colors hover:text-[#F5B841]"
                >
                  {COMPANY_INFO.emails.corporate}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#F5B841]" />
                <a
                  href="https://www.electrocom.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  www.electrocom.in
                </a>
              </p>
            </div>
          </div>

          {/* Our Softwares */}
          <div>
            <h3 className="inline-block border-b-2 border-[#F5B841] pb-1.5 text-sm font-bold tracking-wide text-white">
              Our Softwares
            </h3>
            <ul className="mt-5 space-y-2.5 text-[13px]">
              {FOOTER_SOFTWARES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-slate-300/90 transition-colors hover:text-[#F5B841]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#F5B841]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Sector */}
          <div>
            <h3 className="inline-block border-b-2 border-[#F5B841] pb-1.5 text-sm font-bold tracking-wide text-white">
              Our Sector
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 text-[13px]">
              {SECTORS.map((sector) => (
                <li key={sector} className="inline-flex items-center gap-1.5 text-slate-300/90">
                  <ChevronRight className="h-3.5 w-3.5 text-[#F5B841]/70" />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full-Width Panoramic Ahmedabad Google Map */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-lg">
          <iframe
            title="Electrocom Software Ahmedabad Location Map"
            src="https://maps.google.com/maps?q=Sukhsagar%20Complex%20Usmanpura%20Cross%20Road%20Ashram%20Road%20Ahmedabad%20380013&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="280"
            className="block h-64 w-full min-w-full border-0 sm:h-72"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Keyword Strip matching electrocom.in */}
        <div className="mt-7 grid grid-cols-2 gap-3 border-b border-slate-800 pb-6 text-center text-xs font-medium text-slate-300 sm:grid-cols-4">
          <Link href="/products/easygst" className="transition-colors hover:text-[#F5B841]">GST Software</Link>
          <Link href="/products/easyacc" className="transition-colors hover:text-[#F5B841]">GST Based Accounting Software</Link>
          <Link href="/products/easyacc" className="transition-colors hover:text-[#F5B841]">GST Based Billing Software</Link>
          <Link href="/products/easyoffice" className="transition-colors hover:text-[#F5B841]">GST Based Tax Calculation Software</Link>
        </div>

        {/* Bottom Copyright + Disclosure + Scroll-to-Top */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-slate-300">{COMPANY_INFO.disclosure}</p>
            <p>Quick links: <Link href="/ai-assistant" className="text-[#F5B841] hover:underline">Ask Electro AI</Link> · <Link href="/compare" className="hover:text-white">Compare</Link> · <Link href="/faq" className="hover:text-white">FAQ</Link> · <Link href="/contact" className="hover:text-white">Enquiry</Link></p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/about"
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F5B841] hover:text-[#F5B841]"
            >
              Read More
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5B841] text-[#091B36] shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#eab308]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
