'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { X, Maximize2 } from 'lucide-react';
import { ChatWorkspace } from './ChatWorkspace';

export function FloatingAI() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('electro_ai_greet_dismissed') === '1') return;
    } catch {}
    const timer = setTimeout(() => {
      setShowGreeting(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  function dismissGreeting() {
    setShowGreeting(false);
    try {
      sessionStorage.setItem('electro_ai_greet_dismissed', '1');
    } catch {}
  }

  function openChat() {
    dismissGreeting();
    setOpen(true);
  }

  if (pathname === '/ai-assistant') return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open ? (
        <div className="w-[min(94vw,520px)] overflow-hidden rounded-2xl shadow-2xl shadow-slate-950/35 ring-1 ring-slate-200">
          <div className="flex items-center justify-between bg-[#081A36] px-5 py-3 text-white">
            <span className="inline-flex items-center gap-2 text-xs font-semibold">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-[#F5B841] text-[10px] font-black text-[#081A36]">
                E
              </span>
              Electro AI · Assistant
            </span>
            <div className="flex items-center gap-2">
              <Link
                href="/ai-assistant"
                onClick={() => setOpen(false)}
                title="Open full screen"
                className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="[&>div]:rounded-t-none">
            <ChatWorkspace compact />
          </div>
        </div>
      ) : (
        <>
          {/* Friendly auto greeting bubble */}
          {showGreeting && (
            <div className="relative max-w-[260px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-[#091B36] shadow-xl shadow-slate-900/15">
              <button
                type="button"
                onClick={dismissGreeting}
                aria-label="Dismiss greeting"
                className="absolute right-2 top-2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={openChat}
                className="pr-4 text-left"
              >
                <span className="font-bold text-[#091B36]">Hello! Welcome to Electrocom.</span>
                <br />
                <span className="text-slate-600">
                  Ask <strong className="text-[#2563EB]">Electro AI</strong> about EasyOFFICE, EasyGST, or EasyACC.
                </span>
              </button>
              {/* Small bottom-right speech tail */}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-slate-200 bg-white"
              />
            </div>
          )}

          {/* Branded EC circular orb (no generic browser title tooltip) */}
          <button
            type="button"
            onClick={openChat}
            aria-label="Open Electro AI assistant"
            className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#081A36] shadow-xl shadow-[#081A36]/35 ring-2 ring-[#F5B841] transition-transform duration-200 hover:scale-105 hover:bg-[#0D2852]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              fill="none"
              className="h-7 w-7 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <path d="M12 14H36V21.5H20.5V28H33V35.5H20.5V42.5H36V50H12V14Z" fill="#FFFFFF" />
              <rect x="40" y="14" width="10" height="7.5" rx="1" fill="#F5B841" />
              <rect x="40" y="28.25" width="10" height="7.5" rx="1" fill="#F5B841" />
              <rect x="40" y="42.5" width="10" height="7.5" rx="1" fill="#F5B841" />
            </svg>
            <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-[#081A36] bg-[#22C55E]" />
          </button>
        </>
      )}
    </div>
  );
}
