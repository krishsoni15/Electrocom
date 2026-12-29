'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Mail, ChevronDown, Download, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '@/lib/products';

const PRODUCT_LINKS = [
  { name: 'EasyOFFICE Suite', href: '/products/easyoffice', meta: 'Income Tax · TDS · Audit · CMA · v26.E.09' },
  { name: 'EasyGST', href: '/products/easygst', meta: 'GST Filing & Reconciliation · v26.G.03' },
  { name: 'EasyACC', href: '/products/easyacc', meta: 'Accounting, Inventory & Billing' },
  { name: 'EasyINVEST', href: '/products/easyinvest', meta: 'Portfolio & Contract Note Management' },
  { name: 'Compare Matrix', href: '/compare', meta: 'Side-by-side verified capabilities' },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transparent = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full text-white transition-all duration-300 ${transparent
          ? 'bg-gradient-to-b from-[#061830]/60 via-[#061830]/20 to-transparent'
          : 'border-b border-white/10 bg-[#081A36]/95 shadow-sm backdrop-blur-md'
        }`}
    >
      {/* Top Sleek Transparent Utility Strip — full horizontal span */}
      <div className={`text-[12.5px] transition-colors ${transparent ? 'bg-transparent' : 'bg-[#051226]'}`}>
        <div className="flex h-10 w-full items-center justify-between gap-3 overflow-hidden px-4 whitespace-nowrap sm:gap-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3 sm:gap-6">
            <Link href="/resources" className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-white/95 transition-colors hover:text-[#F5B841] sm:hidden">
              <Download className="h-3.5 w-3.5 shrink-0 text-[#F5B841]" /> Downloads
            </Link>
            <Link href="/resources" className="hidden items-center gap-1.5 whitespace-nowrap font-medium text-white/95 transition-colors hover:text-[#F5B841] sm:inline-flex">
              <Download className="h-3.5 w-3.5 shrink-0 text-[#F5B841]" /> Download EasyGST
            </Link>
            <Link href="/resources" className="hidden items-center gap-1.5 whitespace-nowrap font-medium text-white/95 transition-colors hover:text-[#F5B841] md:inline-flex">
              <Download className="h-3.5 w-3.5 shrink-0 text-[#F5B841]" /> Download EasyACC
            </Link>
            <Link href="/resources" className="hidden items-center gap-1.5 whitespace-nowrap font-medium text-white/95 transition-colors hover:text-[#F5B841] lg:inline-flex">
              <Download className="h-3.5 w-3.5 shrink-0 text-[#F5B841]" /> Download EasyOFFICE
            </Link>
          </div>
          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            <span className="hidden items-center gap-1.5 whitespace-nowrap font-medium text-white/95 md:inline-flex">
              <ShieldCheck className="h-4 w-4 fill-[#22C55E] text-[#061830]" /> ISO 9001:2015 Certified
            </span>
            <a
              href="https://www.easyofficesoftware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#F5B841] hover:underline"
            >
              <span className="hidden sm:inline">Visit </span>easyofficesoftware.com <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Floating Transparent Navbar — full horizontal span */}
      <div className="relative flex h-[68px] w-full items-center justify-between gap-4 px-6 lg:px-10">
        {/* Left Navigation — crisp readable uppercase links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          <div
            className="relative"
            onMouseEnter={() => setProdOpen(true)}
            onMouseLeave={() => setProdOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProdOpen((v) => !v)}
              className="inline-flex items-center gap-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5B841]"
            >
              Products <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {prodOpen && (
              <div className="absolute left-0 top-full w-72 pt-3">
                <div className="rounded-lg border border-slate-200 bg-white p-2 text-[#091B36] shadow-xl shadow-slate-950/20">
                  {PRODUCT_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setProdOpen(false)}
                      className="flex flex-col rounded-md px-3.5 py-2.5 transition-colors hover:bg-slate-50"
                    >
                      <span className="text-xs font-semibold text-[#091B36]">{item.name}</span>
                      <span className="text-[11px] text-slate-500">{item.meta}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Link href="/compare" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5B841]">
            Compare
          </Link>
          <Link href="/reconcile" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5B841]">
            GST Lab
          </Link>
          <Link href="/resources" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5B841]">
            Updates
          </Link>
          <Link href="/faq" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5B841]">
            FAQ
          </Link>
          <Link href="/about" className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#F5B841]">
            About
          </Link>
        </nav>

        {/* Mobile Brand Mark */}
        <Link href="/" aria-label="Electrocom home" className="shrink-0 lg:hidden">
          <BrandLogo variant="hero" />
        </Link>

        {/* Desktop Centered Brand Mark — straddles seamlessly when transparent, centers cleanly in nav row when scrolled */}
        <Link
          href="/"
          aria-label="Electrocom home"
          className={`hidden shrink-0 items-center justify-center px-4 py-1.5 transition-all duration-300 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2 ${transparent ? 'lg:-top-[22px]' : 'lg:top-1/2 lg:-translate-y-1/2'
            }`}
        >
          <BrandLogo variant="hero" />
        </Link>

        {/* Right Contact + Hairline Slanted Enquire CTA */}
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+917927562400"
            className="hidden cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-white transition-colors hover:text-[#F5B841] xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-white/80" /> {COMPANY_INFO.phones[0]}
          </a>
          <a
            href={`mailto:${COMPANY_INFO.emails.corporate}`}
            className="hidden cursor-pointer items-center gap-1.5 text-[13px] font-medium text-white transition-colors hover:text-[#F5B841] 2xl:inline-flex"
          >
            <Mail className="h-4 w-4 text-white/80" /> {COMPANY_INFO.emails.corporate}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 border border-white/80 bg-white/15 px-5 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-xs transition-all hover:bg-white hover:text-[#091B36]"
            style={{ clipPath: 'polygon(0 0, 100% 0, 91% 100%, 0% 100%)' }}
          >
            Enquire
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center text-white lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#081A36] px-5 pb-6 pt-3 text-slate-200 lg:hidden">
          <div className="space-y-1 text-sm font-medium">
            <Link href="/products" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-white">All Products</Link>
            <Link href="/products/easyoffice" onClick={() => setMenuOpen(false)} className="block py-1.5 pl-4 text-slate-300">EasyOFFICE</Link>
            <Link href="/products/easygst" onClick={() => setMenuOpen(false)} className="block py-1.5 pl-4 text-slate-300">EasyGST</Link>
            <Link href="/products/easyacc" onClick={() => setMenuOpen(false)} className="block py-1.5 pl-4 text-slate-300">EasyACC</Link>
            <Link href="/products/easyinvest" onClick={() => setMenuOpen(false)} className="block py-1.5 pl-4 text-slate-300">EasyINVEST</Link>
            <Link href="/compare" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-white">Compare Matrix</Link>
            <Link href="/reconcile" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-white">GST Reconciliation Lab</Link>
            <Link href="/resources" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-white">Downloads &amp; Updates</Link>
            <Link href="/faq" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-white">FAQ</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="block py-2 hover:text-white">About</Link>
            <Link href="/ai-assistant" onClick={() => setMenuOpen(false)} className="block py-2 text-[#F5B841]">Electro AI</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="mt-3 block rounded-md bg-[#F5B841] px-4 py-2.5 text-center font-bold text-[#091B36]">
              Enquire / Book Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
