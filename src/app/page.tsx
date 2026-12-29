import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Download, PlayCircle } from 'lucide-react';
import { HeroSection } from '@/components/HeroSection';
import { BrandLogo } from '@/components/BrandLogo';
import { VideoWalkthrough } from '@/components/VideoWalkthrough';
import { OurSolutionTabs } from '@/components/OurSolutionTabs';
import { ScrollReveal } from '@/components/ScrollReveal';

const FLAGSHIPS = [
  {
    id: 'easyoffice',
    name: 'EasyOFFICE',
    logo: '/electrocom/logos/easyoffice_logo.png',
    desc: 'A Complete Taxation Software including modules of Income Tax software, eTDS Software, Audit Software, CMA data Software & Office Management utilities. Return filing software developed as per IT Department, NSDL & TRACES.',
    features: [
      'IncomeTax Software',
      'TDS Return Software',
      'Audit Software',
      'CMA Software',
      'Office Utility',
      'Data Import from XML, FVU, Excel, Tally',
      'Analysis Reports',
      'Comprehensive Dashboard',
    ],
    href: '/products/easyoffice',
  },
  {
    id: 'easyacc',
    name: 'EasyACC',
    logo: '/electrocom/logos/easyacc_logo.jpg',
    desc: 'A Complete GST-ready Financial Accounting software. Due to its user-friendly advanced features, it is extensively used by Small & Medium Businesses, Traders, Retailers, Dealers, Distributors & Manufacturing Units.',
    features: [
      'Sales Management',
      'Purchase Management',
      'TDS Management',
      'Inventory Management',
      'Bank Management',
      'Cash Management',
      'Job Work Management',
      'Comprehensive Dashboard',
    ],
    href: '/products/easyacc',
  },
  {
    id: 'easygst',
    name: 'EasyGST',
    logo: '/electrocom/logos/easygst_logo.png',
    desc: 'One stop solution for all GST compliances. Simple and easy to operate GST e-filing software with e-payment of taxes, GSTR-2A / 2B reconciliation, ITC match/mismatch reports & bulk GSTIN verification.',
    features: [
      'GST Returns (GSTR-1, 3B, 9, 9C)',
      'Return Statistics',
      'GST e-Payment',
      'Reconciliation of Sales & Purchase Invoice',
      'Generation of Invoice',
      'Data Import from Accounting Software',
      'SMS / Email Integration',
      'Comprehensive GST Dashboard',
    ],
    href: '/products/easygst',
  },
];

const MORE_SOFTWARES = [
  { name: 'EasyTax', logo: '/electrocom/logos/easytax_logo.jpg', desc: 'Fully menu-driven Windows-based Income Tax software with import/export facility, auto calculation, online PAN/TAN verification, direct e-Return & e-Payment facility.', href: '/products/easyoffice' },
  { name: 'EasyAudit', logo: '/electrocom/logos/easyaudit_logo.jpg', desc: 'Prepares Company Audit, Tax Audit & Trust Audit, auto generation of Account Statements, data import facility, auto fill up of Audit forms & CARO report facility.', href: '/products/easyoffice' },
  { name: 'EasyCMA', logo: '/electrocom/logos/easycma_logo.jpg', desc: 'Prepare CMA Data for multiple years, calculation of MPBF, preparation of depreciation chart, DFDR & auto interest calculation, present value & maturity value calculations.', href: '/products/easyoffice' },
  { name: 'eTDSR', logo: '/electrocom/logos/etdsr_logo.jpg', desc: 'Prepare eTDS & eTCS Return for unlimited clients, e-TDS FVU file & Form 27A, import & export facility, revised return through CORRECTION module & certificate register.', href: '/products/easyoffice' },
  { name: 'EasyInvest', logo: '/electrocom/logos/easyinvest_logo.jpg', desc: 'Investment Management Software. Manage accounting, investments, Share/Stock, Mutual Fund, Commodity transactions and generate extensive analysis reports.', href: '/products/easyinvest' },
  { name: 'EasyWeb', logo: '/electrocom/logos/easyweb_logo.jpg', desc: 'Online client document management system linked with various Electrocom software products, combining web presence with office management tools.', href: '/products' },
];

const AUTOMATION_PRODUCTS = [
  { label: 'Counter', img: '/electrocom/automation/am1.png' },
  { label: 'Control Panel', img: '/electrocom/automation/am2.png' },
  { label: 'Loom Data Monitor', img: '/electrocom/automation/am3.png' },
  { label: 'Data Loggers', img: '/electrocom/automation/am4.png' },
  { label: 'Timers', img: '/electrocom/automation/am5.png' },
  { label: 'Sequence Controller', img: '/electrocom/automation/am6.png' },
];

const MORE_AUTOMATION_LINKS = [
  'Temperature Controller',
  'Production Data Monitor',
  'Annunciator System',
  'Special Devices',
  'Industrial Software',
  'View All Products',
];

const CLIENT_LOGOS = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].map(
  (n) => `/electrocom/clients/${n}.jpg`
);

export default function HomePage() {
  return (
    <div className="bg-white text-[#0F172A]">
      {/* 1. Full-Bleed Ledger Video Hero */}
      <HeroSection />

      {/* 2. Welcome to Electrocom + Demo Video (Left text / Right video) */}
      <section
        id="overview-video"
        className="w-full scroll-mt-24 bg-[#FAFCFF] bg-[radial-gradient(ellipse_55%_60%_at_80%_50%,rgba(37,99,235,0.10),transparent_70%),radial-gradient(ellipse_45%_50%_at_12%_20%,rgba(245,184,65,0.13),transparent_70%)] px-6 py-20 sm:px-10 lg:px-12 lg:py-24"
      >
        <ScrollReveal className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#475467]">
              <span className="h-px w-8 bg-[#D97706]" />
              <span>Welcome to Electrocom</span>
            </div>
            <h2 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-[#091B36] sm:text-4xl xl:text-[42px]">
              EASYOFFICE — Easy, Effective &amp; Efficient Taxation Software
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#475467] sm:text-base">
              Electrocom — A professionally managed organization engaged in the field of Software Development,
              Taxation Software, Electronics Process Control Solutions &amp; Industrial Automation for more than 15 years.
              Our dedicated and qualified team works hard to provide quality products &amp; services at competitive prices,
              with user-friendly operations, accuracy, taxation process automation, and after-sales support.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                <BrandLogo variant="icon" className="h-6 w-6" /> ISO 9001:2015 Certified
              </span>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#091B36] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Read More <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <VideoWalkthrough />
          </div>
        </ScrollReveal>
      </section>

      {/* 3. SOFTWARES — Exact 3 Flagships + 6 Modules/Utilities from electrocom.in */}
      <section className="bg-grid-editorial w-full border-y border-slate-200 px-6 py-20 sm:px-10 lg:px-12">
        <ScrollReveal className="mx-auto w-full max-w-[1600px]">
          <div className="mb-12 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#2563EB]">Official Catalogue</p>
            <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#091B36]">Softwares</h2>
          </div>

          {/* Primary 3 Cards */}
          <div className="grid gap-6 lg:grid-cols-3">
            {FLAGSHIPS.map((sw) => (
              <div
                key={sw.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex h-20 items-center justify-center rounded-lg border border-slate-100 bg-white px-4">
                    <img src={sw.logo} alt={`${sw.name} logo`} className="max-h-14 w-auto object-contain" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#091B36]">{sw.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475467]">{sw.desc}</p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {sw.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center text-xs font-semibold">
                  <Link
                    href="/resources"
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-200 py-2 text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </Link>
                  <a
                    href="#overview-video"
                    className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-200 py-2 text-slate-700 hover:bg-slate-50"
                  >
                    <PlayCircle className="h-3.5 w-3.5" /> Video
                  </a>
                  <Link
                    href={sw.href}
                    className="inline-flex items-center justify-center gap-1 rounded-md bg-[#091B36] py-2 text-white hover:bg-[#1D4ED8]"
                  >
                    More →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary 6 Modules / Products */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MORE_SOFTWARES.map((sw) => (
              <div key={sw.name} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
                <div>
                  <div className="flex h-16 items-center justify-center rounded-lg border border-slate-100 px-3">
                    <img src={sw.logo} alt={`${sw.name} logo`} className="max-h-11 w-auto object-contain" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#091B36]">{sw.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475467]">{sw.desc}</p>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center text-[11px] font-semibold">
                  <Link href="/resources" className="rounded border border-slate-200 py-1.5 text-slate-700 hover:bg-slate-50">
                    Catalogue
                  </Link>
                  <a href="#overview-video" className="rounded border border-slate-200 py-1.5 text-slate-700 hover:bg-slate-50">
                    Video
                  </a>
                  <Link href={sw.href} className="rounded bg-slate-100 py-1.5 text-[#091B36] hover:bg-slate-200">
                    More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 4. AUTOMATION PRODUCT */}
      <section className="bg-dots-editorial w-full px-6 py-20 sm:px-10 lg:px-12">
        <ScrollReveal className="mx-auto w-full max-w-[1600px]">
          <div className="mb-10 text-center">
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D97706]">
              <span className="h-px w-8 bg-[#D97706]" />
              <span>Industrial Division</span>
              <span className="h-px w-8 bg-[#D97706]" />
            </div>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#091B36] sm:text-4xl">Automation Product</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {AUTOMATION_PRODUCTS.map((item) => (
              <Link
                key={item.label}
                href="/about"
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#D97706]/50 hover:shadow-md"
              >
                <div className="flex aspect-square items-center justify-center rounded-lg bg-slate-50 p-2">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-xs font-bold text-[#091B36]">{item.label}</p>
                <span className="mt-1 inline-block text-[11px] font-semibold text-[#D97706] group-hover:underline">Detail →</span>
              </Link>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {MORE_AUTOMATION_LINKS.map((label) => (
              <Link
                key={label}
                href="/about"
                className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#091B36]/30 hover:bg-[#091B36] hover:text-white"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#091B36] transition-colors group-hover:text-white">{label}</span>
                <span className="mt-1 text-[11px] font-medium text-[#2563EB] transition-colors group-hover:text-[#F5B841]">Detail →</span>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. OUR SOLUTION — Interactive 4-Tab Showcase */}
      <OurSolutionTabs />

      {/* 6. OUR CLIENTS — Smooth Infinite Horizontal Logo Marquee */}
      <section className="w-full overflow-hidden border-t border-slate-200 bg-white py-20">
        <div className="mx-auto w-full max-w-[1600px] px-6 text-center sm:px-10 lg:px-12">
          <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-500">
            <span className="h-px w-8 bg-[#D97706]" />
            <span>Trusted Across Industries</span>
            <span className="h-px w-8 bg-[#D97706]" />
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#091B36] sm:text-4xl">Our Clients</h2>
          <p className="mt-2 text-xs text-slate-500">Hover any logo to pause</p>
        </div>

        <div className="clients-marquee-wrap relative mt-10 w-full overflow-hidden py-4">
          {/* Soft edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
          />

          <div className="clients-marquee-track gap-6 pr-6">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-5 py-3 shadow-xs transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-md"
              >
                <img
                  src={src}
                  alt={`Electrocom client logo ${(idx % CLIENT_LOGOS.length) + 1}`}
                  className="max-h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
