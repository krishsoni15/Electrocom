'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export function MainContainer({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  // Fixed header height = h-10 (40px) utility strip + h-[70px] (70px) main nav = 110px
  return <main className={`flex-1 ${isHome ? '' : 'pt-[110px]'}`}>{children}</main>;
}
