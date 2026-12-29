'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Calculator,
  Receipt,
  Briefcase,
  Layers,
  Search,
  BarChart3,
  Globe,
  Cpu,
  Gauge,
  Activity,
  Timer,
  Sliders,
  Thermometer,
  Bell,
  Code2,
  Building2,
  Landmark,
  Factory,
  ShoppingBag,
  HeartPulse,
  Zap,
  MonitorSmartphone,
  HardHat,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

type TabKey = 'softwares' | 'automation' | 'solutions' | 'industries';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'softwares', label: 'Softwares' },
  { key: 'automation', label: 'Automation Products' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'industries', label: 'Industries / Sectors' },
];

const SOFTWARE_ITEMS = [
  { name: 'EasyOFFICE', subtitle: 'A Complete Taxation Software', icon: Layers, href: '/products/easyoffice' },
  { name: 'EasyACC', subtitle: 'GST-based Accounting Software', icon: Calculator, href: '/products/easyacc' },
  { name: 'EasyGST', subtitle: 'GST Return Filing Software', icon: Receipt, href: '/products/easygst' },
  { name: 'EasyINVEST', subtitle: 'Portfolio Management Software', icon: Briefcase, href: '/products/easyinvest' },
  { name: 'EasyTAX', subtitle: 'Income Tax Software', icon: FileText, href: '/products/easyoffice' },
  { name: 'eTDS', subtitle: 'TDS / TCS Return Software', icon: CheckCircle2, href: '/products/easyoffice' },
  { name: 'EasyAUDIT', subtitle: 'Audit & Balance Sheet Software', icon: Search, href: '/products/easyoffice' },
  { name: 'EasyCMA', subtitle: 'CMA Data & MPBF Software', icon: BarChart3, href: '/products/easyoffice' },
  { name: 'EasyWEB', subtitle: 'Client Document Management', icon: Globe, href: '/products' },
];

const AUTOMATION_ITEMS = [
  { name: 'Counter', subtitle: 'Industrial Digital Counters', icon: Gauge },
  { name: 'Control Panel', subtitle: 'Custom Process Control Panels', icon: Sliders },
  { name: 'Loom Data Monitor', subtitle: 'Real-time Loom Efficiency', icon: Activity },
  { name: 'Data Loggers', subtitle: 'Multi-channel Time & Data', icon: Cpu },
  { name: 'Timers', subtitle: 'Precision Sequence Timers', icon: Timer },
  { name: 'Sequence Controller', subtitle: 'Automated Step Control', icon: Layers },
  { name: 'Temperature Controller', subtitle: 'Process Heat Monitoring', icon: Thermometer },
  { name: 'Annunciator System', subtitle: 'Industrial Fault Alarms', icon: Bell },
  { name: 'Industrial Software', subtitle: 'Custom Factory Telemetry', icon: Code2 },
];

const SOLUTION_ITEMS = [
  { name: 'Taxation Automation', subtitle: 'ITR, eTDS, Audit & CMA workflows for CAs & tax practitioners.', href: '/products/easyoffice' },
  { name: 'GST Reconciliation', subtitle: 'GSTR-2A / 2B matching, ITC verification & portal imports.', href: '/reconcile' },
  { name: 'Business Accounting', subtitle: 'Billing, inventory, job work & GST-ready financial statements.', href: '/products/easyacc' },
  { name: 'Investment Tracking', subtitle: 'Shares, mutual funds, commodities & capital gain reports.', href: '/products/easyinvest' },
  { name: 'Multi-User LAN Setup', subtitle: 'Shared central office database across networked workstations.', href: '/faq' },
  { name: 'Industrial Automation', subtitle: 'Electronics process control hardware & monitoring systems.', href: '/about' },
];

const INDUSTRY_ITEMS = [
  { name: 'Finance', icon: Landmark },
  { name: 'Banking', icon: Building2 },
  { name: 'Manufacturing', icon: Factory },
  { name: 'Service Sector', icon: MonitorSmartphone },
  { name: 'Infrastructure', icon: HardHat },
  { name: 'Power', icon: Zap },
  { name: 'Information Technology', icon: Code2 },
  { name: 'Retail', icon: ShoppingBag },
  { name: 'Pharma Healthcare', icon: HeartPulse },
];

export function OurSolutionTabs() {
  const [active, setActive] = useState<TabKey>('softwares');

  return (
    <section className="bg-grid-editorial w-full border-y border-slate-200 px-6 py-20 sm:px-10 lg:px-12">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#2563EB]">
            <span className="h-px w-8 bg-[#D97706]" />
            <span>Explore Ecosystem</span>
            <span className="h-px w-8 bg-[#D97706]" />
          </div>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[#091B36] sm:text-4xl">Our Solution</h2>
        </div>

        {/* Clean Tab Bar with Smooth Active Underline */}
        <div className="overflow-x-auto border-b border-slate-200">
          <div className="flex min-w-max items-center justify-center gap-2 sm:gap-4" role="tablist">
            {TABS.map((tab) => {
              const isActive = active === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(tab.key)}
                  className={`relative px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors sm:px-6 sm:text-[13px] ${
                    isActive ? 'text-[#091B36]' : 'text-slate-500 hover:text-[#2563EB]'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.span
                      layoutId="solution-tab-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-t bg-[#D97706]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Tab Panel */}
        <div className="mt-10 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
            >
              {active === 'softwares' && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {SOFTWARE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#091B36]/8 to-[#2563EB]/10 text-[#091B36] ring-1 ring-slate-200/70 transition-all duration-200 group-hover:from-[#091B36] group-hover:to-[#1E3A8A] group-hover:text-[#F5B841] group-hover:ring-[#F5B841]/40">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#091B36]">{item.name}</p>
                          <p className="truncate text-xs text-slate-500">{item.subtitle}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[#2563EB]" />
                      </Link>
                    );
                  })}
                </div>
              )}

              {active === 'automation' && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {AUTOMATION_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href="/about"
                        className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706]/50 hover:shadow-md"
                      >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#D97706]/12 to-[#F5B841]/15 text-[#B45309] ring-1 ring-amber-200/70 transition-all duration-200 group-hover:from-[#091B36] group-hover:to-[#1E3A8A] group-hover:text-[#F5B841] group-hover:ring-[#F5B841]/40">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#091B36]">{item.name}</p>
                          <p className="truncate text-xs text-slate-500">{item.subtitle}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[#D97706]" />
                      </Link>
                    );
                  })}
                </div>
              )}

              {active === 'solutions' && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {SOLUTION_ITEMS.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
                    >
                      <div>
                        <p className="text-base font-bold text-[#091B36]">{item.name}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#475467]">{item.subtitle}</p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                        Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {active === 'industries' && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                  {INDUSTRY_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href="/about"
                        className="group flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md"
                      >
                        <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#091B36]/8 to-[#2563EB]/10 text-[#091B36] ring-1 ring-slate-200/70 transition-all duration-200 group-hover:from-[#091B36] group-hover:to-[#1E3A8A] group-hover:text-[#F5B841] group-hover:ring-[#F5B841]/40">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="mt-3 text-xs font-semibold text-[#091B36]">{item.name}</p>
                      </Link>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

