'use client';

import React, { useEffect, useState } from 'react';

/**
 * Clean, instant intro loader featuring the transparent Havelia Ispat logo
 * (no spinning rings, no black fill inside logo, smooth GPU fade-out).
 */
export function IntroLoader() {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const visibleMs = prefersReduced ? 350 : 1200;
    let unmountTimer: number | undefined;

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      unmountTimer = window.setTimeout(() => setMounted(false), 460);
    }, visibleMs);

    return () => {
      window.clearTimeout(fadeTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Havelia Ispat Trading Private Limited"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090D14] px-6 text-center text-white transition-[opacity,transform] duration-[450ms] ease-out ${
        fading ? 'pointer-events-none scale-[1.02] opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle warm radial glow behind logo */}
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FF7A2F]/20 blur-3xl sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      {/* Transparent high-res logo — no spinning rings, no black cutout */}
      <div className="hi-loader-logo relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
        <img
          src="/images/havelia-logo-transparent.png"
          alt="Havelia Ispat Trading Private Limited logo"
          width={512}
          height={512}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-contain drop-shadow-[0_0_32px_rgba(255,122,47,0.35)]"
        />
      </div>

      {/* Full Company Name */}
      <div className="relative mt-7 max-w-2xl">
        <div className="loader-en font-display text-2xl font-bold uppercase leading-tight tracking-[0.06em] text-white sm:text-4xl">
          Havelia Ispat Trading Private Limited
        </div>
        <div className="loader-hi font-display text-2xl font-bold leading-snug tracking-[0.02em] text-white sm:text-4xl">
          हवेलिया इस्पात ट्रेडिंग प्राइवेट लिमिटेड
        </div>

        <p className="loader-en mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#FF9D66] sm:text-sm">
          Since 1999 • Build Strong. Build With Trust.
        </p>
        <p className="loader-hi mt-2 text-xs font-semibold tracking-[0.08em] text-[#FF9D66] sm:text-sm">
          1999 से • मजबूत निर्माण। अटूट विश्वास।
        </p>
      </div>

      {/* Clean horizontal progress sweep */}
      <div className="relative mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-white/12 sm:w-56">
        <div className="hi-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#E8611A] via-[#FF8E47] to-[#FFB07C]" />
      </div>
    </div>
  );
}
