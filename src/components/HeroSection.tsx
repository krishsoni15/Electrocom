'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  FileText,
  Layers,
  Search,
  BarChart3,
  Receipt,
  Calculator,
  Briefcase,
  Headphones,
  Download,
  Sparkles,
} from 'lucide-react';
import Ledger from './Ledger';

const BOTTOM_SHORTCUTS = [
  { label: 'IncomeTax', href: '/products/easyoffice', icon: FileText },
  { label: 'TDS', href: '/products/easyoffice', icon: Layers },
  { label: 'Audit', href: '/products/easyoffice', icon: Search },
  { label: 'CMA', href: '/products/easyoffice', icon: BarChart3 },
  { label: 'GST', href: '/products/easygst', icon: Receipt },
  { label: 'Accounting', href: '/products/easyacc', icon: Calculator },
  { label: 'Portfolio', href: '/products/easyinvest', icon: Briefcase },
  { label: 'Support', href: '/contact', icon: Headphones },
];

export function HeroSection() {
  return (
    <section className="flex min-h-screen w-full flex-col overflow-hidden">
      {/* Main Full-Height Deep-Navy Hero with LIVE Ledger Desktop/Mobile Video */}
      <div
        className="relative isolate flex flex-1 items-end overflow-hidden bg-[#061830] pt-28"
        style={{ position: 'relative', isolation: 'isolate', overflow: 'hidden' }}
      >
        {/* Silent orientation-aware background video (Ledger-Desktop.mp4 / Ledger-Mobile.mp4) */}
        <Ledger shade={false} />

        {/* Gentle bottom gradient only (keeps upper video crystal clear like Viral Fabrics) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#061830]/78 via-[#061830]/24 via-42% to-transparent"
        />

        <div className="relative z-[2] flex w-full flex-col items-start justify-between gap-6 px-6 pb-9 pt-24 lg:flex-row lg:items-end lg:px-10 lg:pb-11">
          <div className="min-w-0 flex-1 space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-slate-100"
            >
              <span className="h-[2px] w-8 bg-[#F5B841]" />
              <span>
                Electrocom Software <span className="mx-1.5 text-[#F5B841]">•</span>{' '}
                <span className="font-editorial text-[16px] italic font-normal normal-case tracking-normal text-white">
                  est. Ahmedabad, India
                </span>
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
              className="text-3xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(6,24,48,0.5)] sm:text-5xl lg:whitespace-nowrap lg:text-[42px] xl:text-[52px] 2xl:text-[60px]"
            >
              We value your business.{' '}
              <span className="font-editorial italic font-semibold tracking-normal text-[#F5B841]">
                We&apos;ll help you build it.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: 'easeOut' }}
              className="max-w-2xl text-sm leading-relaxed text-slate-100 drop-shadow-[0_1px_10px_rgba(6,24,48,0.55)] sm:text-[15.5px]"
            >
              Income Tax, TDS, Audit, CMA, GST return filing, accounting, and industrial automation software
              trusted by thousands of users across India.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: 'easeOut' }}
            className="flex shrink-0 flex-wrap items-center gap-6"
          >
            <a
              href="#overview-video"
              className="group inline-flex items-center gap-2.5 border-b border-white/80 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white drop-shadow-[0_1px_8px_rgba(6,24,48,0.5)] transition-colors hover:border-[#F5B841] hover:text-[#F5B841]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch Demo Film
            </a>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#F5B841] px-7 py-3.5 text-sm font-bold text-[#091B36] shadow-lg shadow-amber-500/25 transition-all hover:bg-[#eab308]"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Edge-to-Edge Horizontal Balanced White Icon Bar */}
      <div className="shrink-0 border-b border-slate-200 bg-white shadow-xs">
        <div className="flex w-full flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-10 lg:py-4">
          <div className="grid flex-1 grid-cols-4 gap-1.5 sm:gap-2 lg:flex lg:flex-nowrap lg:items-center lg:justify-between lg:divide-x lg:divide-slate-200 lg:pr-6">
            {BOTTOM_SHORTCUTS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center text-[11px] font-semibold text-[#091B36] transition-colors hover:bg-slate-50 hover:text-[#2563EB] sm:text-xs lg:flex-1 lg:flex-row lg:gap-2.5 lg:whitespace-nowrap lg:rounded-none lg:px-3 lg:text-[14px] lg:first:justify-start lg:first:pl-0 lg:hover:bg-transparent xl:px-4"
                >
                  <Icon className="h-4.5 w-4.5 shrink-0 stroke-[1.7] text-[#091B36] lg:h-5 lg:w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center lg:pr-16">
            <Link
              href="/resources"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#091B36] transition-colors hover:border-[#091B36] hover:bg-slate-50 lg:w-auto lg:text-[14px]"
            >
              <Download className="h-4 w-4" /> Download Update
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
