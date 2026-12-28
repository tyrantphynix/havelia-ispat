'use client';

import React, { useEffect, useRef, useState } from 'react';

export function IntroLoader() {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let done = false;
    let fadeTimer: number | undefined;
    let unmountTimer: number | undefined;

    const finish = () => {
      if (done) return;
      done = true;
      setFading(true);
      unmountTimer = window.setTimeout(() => setMounted(false), 460);
    };

    const startTime = Date.now();
    const minVisibleMs = prefersReduced ? 300 : 1050;
    const maxWaitMs = 2200;

    const scheduleFinish = () => {
      const elapsed = Date.now() - startTime;
      const wait = Math.max(0, minVisibleMs - elapsed);
      fadeTimer = window.setTimeout(finish, wait);
    };

    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      scheduleFinish();
    } else if (img) {
      img.addEventListener('load', scheduleFinish, { once: true });
      img.addEventListener('error', scheduleFinish, { once: true });
    } else {
      scheduleFinish();
    }

    // Hard safety cap so loader never hangs on slow networks
    const safetyTimer = window.setTimeout(finish, maxWaitMs);

    return () => {
      if (img) {
        img.removeEventListener('load', scheduleFinish);
        img.removeEventListener('error', scheduleFinish);
      }
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
      window.clearTimeout(safetyTimer);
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

      {/* Logo visible immediately from frame 0 — zero opacity:0 wait */}
      <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
        <div
          className="hi-loader-ring absolute inset-0 rounded-full border-2 border-white/10 border-t-[#FF7A2F] border-r-[#FF7A2F]/60"
          aria-hidden="true"
        />
        <div className="hi-loader-logo relative flex h-[136px] w-[136px] items-center justify-center overflow-hidden rounded-full bg-[#090D14] shadow-[0_0_50px_rgba(255,122,47,0.34)] ring-2 ring-[#FF7A2F]/45 sm:h-[168px] sm:w-[168px]">
          <img
            ref={imgRef}
            src="/images/havelia-logo-client.jpg"
            alt="Havelia Ispat Trading Private Limited logo"
            width={640}
            height={640}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full rounded-full object-cover"
          />
        </div>
      </div>

      {/* Full Company Name (SSR-safe language switch via html[lang]) */}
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

      {/* Smooth GPU progress bar sweep */}
      <div className="relative mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-white/12 sm:w-56">
        <div className="hi-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#E8611A] via-[#FF8E47] to-[#FFB07C]" />
      </div>
    </div>
  );
}
