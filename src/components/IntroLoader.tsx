'use client';

import React, { useEffect, useState } from 'react';

const FLAG_STRIPS = 12;

/**
 * Pure CSS + exact Flag-Code-proportioned SVG Indian National Flag (Tiranga)
 * rendered only inside the IntroLoader with a dignified breeze-wave animation.
 */
function WavingTiranga() {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <div
      className="pointer-events-none absolute right-4 top-4 z-10 flex items-start gap-0 sm:right-8 sm:top-6"
      aria-label="Indian National Flag"
      role="img"
    >
      {/* Subtle metallic flagpole with finial */}
      <div className="flex flex-col items-center">
        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FCD97E] via-[#D9A74A] to-[#8C641B] shadow-sm" />
        <span className="h-20 w-[3px] rounded-b-full bg-gradient-to-b from-[#E5E7EB] via-[#9CA3AF] to-[#4B5563] sm:h-24" />
      </div>

      {/* 3:2 Tiranga cloth made of smoothly oscillating vertical slices */}
      <div
        className="relative mt-[6px] flex overflow-hidden rounded-r-[2px] shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        style={{ width: 96, height: 64 }}
      >
        {Array.from({ length: FLAG_STRIPS }).map((_, idx) => {
          const stripW = 96 / FLAG_STRIPS;
          const xOffset = idx * stripW;
          return (
            <div
              key={idx}
              className="hi-flag-strip h-full shrink-0 overflow-hidden"
              style={{
                width: stripW + 0.6,
                marginRight: -0.6,
                animationDelay: `${idx * -0.11}s`,
              }}
            >
              <svg
                viewBox="0 0 90 60"
                width={96}
                height={64}
                style={{ transform: `translateX(-${xOffset}px)` }}
                className="block max-w-none"
                aria-hidden="true"
              >
                {/* Exact Flag Code bands: India Saffron / White / India Green */}
                <rect x="0" y="0" width="90" height="20" fill="#FF9933" />
                <rect x="0" y="20" width="90" height="20" fill="#FFFFFF" />
                <rect x="0" y="40" width="90" height="20" fill="#138808" />

                {/* 24-spoke Navy Blue Ashoka Chakra centered in white band */}
                <g transform="translate(45, 30)">
                  <circle cx="0" cy="0" r="8.2" fill="none" stroke="#000080" strokeWidth="1.25" />
                  <circle cx="0" cy="0" r="1.45" fill="#000080" />
                  {spokes.map((deg) => (
                    <line
                      key={deg}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-7.8"
                      stroke="#000080"
                      strokeWidth="0.6"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                </g>

                {/* Subtle cloth fold sheen */}
                <rect
                  x={idx * (90 / FLAG_STRIPS)}
                  y="0"
                  width={90 / FLAG_STRIPS + 0.5}
                  height="60"
                  fill={idx % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
                />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Intro loader featuring:
 * - Real Reliance MET City (Jhajjar) warehouse backdrop
 * - Dignified waving Tiranga in the top-right corner (loader only)
 * - Transparent Havelia Ispat logo (no spinning rings) + full company name
 */
export function IntroLoader() {
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const visibleMs = prefersReduced ? 400 : 2600;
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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#090D14] px-6 text-center text-white transition-[opacity,transform] duration-[460ms] ease-out ${
        fading ? 'pointer-events-none scale-[1.02] opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Real Reliance MET City (Jhajjar) warehouse backdrop */}
      <img
        src="/images/jhajjar-hub-golden.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center opacity-55"
      />
      {/* Rich dark cinematic vignette so logo, text & Tiranga stay crisp */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070B12]/78 via-[#070B12]/66 to-[#070B12]/88"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,13,20,0.45)_0%,rgba(7,11,18,0.82)_100%)]"
        aria-hidden="true"
      />

      {/* Waving Indian National Flag — Loader only */}
      <WavingTiranga />

      {/* Subtle warm radial glow behind logo */}
      <div
        className="pointer-events-none relative h-0 w-0"
        aria-hidden="true"
      >
        <div className="absolute -left-40 -top-12 h-80 w-80 rounded-full bg-[#FF7A2F]/22 blur-3xl sm:-left-48 sm:h-96 sm:w-96" />
      </div>

      {/* Transparent high-res logo — no spinning rings, no black cutout */}
      <div className="hi-loader-logo relative z-10 flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
        <img
          src="/images/havelia-logo-transparent.png"
          alt="Havelia Ispat Trading Private Limited logo"
          width={512}
          height={512}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-contain drop-shadow-[0_0_32px_rgba(255,122,47,0.4)]"
        />
      </div>

      {/* Full Company Name */}
      <div className="relative z-10 mt-7 max-w-2xl">
        <div className="loader-en font-display text-2xl font-bold uppercase leading-tight tracking-[0.06em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-4xl">
          Havelia Ispat Trading Private Limited
        </div>
        <div className="loader-hi font-display text-2xl font-bold leading-snug tracking-[0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-4xl">
          हवेलिया इस्पात ट्रेडिंग प्राइवेट लिमिटेड
        </div>

        <p className="loader-en mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFB07C] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] sm:text-sm">
          Since 1999 • Build Strong. Build With Trust.
        </p>
        <p className="loader-hi mt-2 text-xs font-semibold tracking-[0.08em] text-[#FFB07C] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] sm:text-sm">
          1999 से • मजबूत निर्माण। अटूट विश्वास।
        </p>
      </div>

      {/* Clean horizontal progress sweep synced to visibleMs */}
      <div className="relative z-10 mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-white/20 sm:w-56">
        <div className="hi-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#FF9933] via-[#FFFFFF] to-[#138808]" />
      </div>

      {/* Subtle warehouse caption */}
      <p className="relative z-10 mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white/75 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
        <span className="loader-en">Gurugram &amp; Reliance MET City (Jhajjar) • Pan India Supply</span>
        <span className="loader-hi">गुरुग्राम एवं रिलायंस एमईटी सिटी (झज्जर) • पैन इंडिया सप्लाई</span>
      </p>
    </div>
  );
}
