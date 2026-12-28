'use client';

import React, { useEffect, useState } from 'react';

/**
 * Choreographed intro loader (no spinning ring, zero black fill inside logo):
 * 1) Top bar ("—") of ह sweeps left → right (0.00s – 0.42s)
 * 2) Full Devanagari ह forms smoothly downward (0.32s – 0.94s)
 * 3) Circular line draws smoothly 360° around it (0.85s – 1.57s)
 * 4) Full transparent client logo (with white हवेलिया micro-text) crossfades cleanly (1.38s – 1.88s)
 * 5) Full company name, tagline & progress bar glide up below (1.48s – 2.00s)
 */
export function IntroLoader() {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const visibleMs = prefersReduced ? 450 : 2350;
    let unmountTimer: number | undefined;

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
      unmountTimer = window.setTimeout(() => setMounted(false), 480);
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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090D14] px-6 text-center text-white transition-[opacity,transform] duration-[460ms] ease-out ${
        fading ? 'pointer-events-none scale-[1.02] opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FF7A2F]/18 blur-3xl sm:h-[26rem] sm:w-[26rem]"
        aria-hidden="true"
      />

      {/* Animated Emblem Stage */}
      <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
        {/* Step 1 & 2: Top bar ("—") first, then full Devanagari ह */}
        <div className="hi-anim-ha-stage absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Step 1: Shirorekha top horizontal bar draws left → right */}
            <rect
              x="54"
              y="62"
              width="92"
              height="9.5"
              rx="4.75"
              fill="#FF7A2F"
              className="hi-anim-bar"
            />
            {/* Step 2: Full ह forms smoothly downward beneath the top bar */}
            <g className="hi-anim-ha">
              <text
                x="100"
                y="138"
                textAnchor="middle"
                fill="#FF8E47"
                className="font-hindi"
                style={{
                  fontSize: '126px',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                ह
              </text>
            </g>
          </svg>
        </div>

        {/* Step 3: Crisp circular line draws 360° clockwise (NOT spinning) */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke="#FF7A2F"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="hi-anim-circle"
          />
        </svg>

        {/* Step 4: Full transparent high-res client logo crossfades cleanly inside circle (NO black fill) */}
        <div className="hi-anim-logo-final relative flex h-[86%] w-[86%] items-center justify-center">
          <img
            src="/images/havelia-logo-transparent.png"
            alt="Havelia Ispat Trading Private Limited logo"
            width={512}
            height={512}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-full w-full object-contain drop-shadow-[0_0_24px_rgba(255,122,47,0.35)]"
          />
        </div>
      </div>

      {/* Step 5: Full Company Name + Tagline glide up below */}
      <div className="hi-anim-text relative mt-7 max-w-2xl">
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
