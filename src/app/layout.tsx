import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingAI } from '@/components/FloatingAI';
import { MainContainer } from '@/components/MainContainer';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta-sans',
  weight: ['400', '500', '600', '700', '800'],
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Electrocom — Financial, Taxation & GST Software Concept',
  description:
    'Independent editorial redesign concept & RAG AI demonstration for Electrocom Software Pvt. Ltd. covering EasyOFFICE, EasyGST, and EasyACC.',
  icons: {
    icon: '/brand/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${cormorantGaramond.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#0F172A]">
        <Header />
        <MainContainer>{children}</MainContainer>
        <Footer />
        <FloatingAI />
      </body>
    </html>
  );
}
