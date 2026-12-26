'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { LogoMark } from '@/components/LogoMark';
import { company } from '@/lib/data';

export default function RootRedirectPage() {
  useEffect(() => {
    try {
      const saved = localStorage.getItem('hi-lang');
      const target = saved === 'hi' ? '/hi/' : '/en/';
      window.location.replace(target);
    } catch {
      window.location.replace('/en/');
    }
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0A0E14] px-6 text-center text-white">
      <LogoMark className="h-14 w-14" />
      <h1 className="mt-5 font-display text-4xl font-bold uppercase tracking-wide">
        {company.legalName}
      </h1>
      <p className="mt-2 text-sm text-white/70">
        Select your language / अपनी भाषा चुनें
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/en/"
          className="rounded-lg bg-[#FF7A2F] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#ec661c]"
        >
          English
        </Link>
        <Link
          href="/hi/"
          className="rounded-lg border border-white/20 bg-white/10 px-6 py-2.5 font-hindi text-sm font-bold text-white transition hover:bg-white/20"
        >
          हिंदी
        </Link>
      </div>
    </main>
  );
}

