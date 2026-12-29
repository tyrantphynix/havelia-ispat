'use client';

import React, { useEffect, useState } from 'react';

/**
 * Photorealistic dusk-lit Indian National Flag (Tiranga) for the IntroLoader sky.
 * Uses subdued twilight-matched Flag Code colors, soft woven cloth folds, specular
 * sunset highlights, and a gentle organic SVG cloth-displacement wave — zero harsh
 * cartoon strips. Grounded on a tall brushed-steel flagpole rising behind the sky edge.
 */
function RealisticDuskTiranga() {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <div
      className="pointer-events-none absolute right-3 top-3 z-10 select-none sm:right-8 sm:top-5 md:right-12 md:top-7"
      aria-label="Indian National Flag"
      role="img"
    >
      <svg
        viewBox="0 0 240 230"
        className="w-[126px] sm:w-[164px] md:w-[192px] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          {/* Ambient dusk-matched fabric tones (Flag Code accurate, naturally lit for evening sky) */}
          <linearGradient id="tr-saffron" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E68A32" />
            <stop offset="32%" stopColor="#CC6D1F" />
            <stop offset="56%" stopColor="#E08430" />
            <stop offset="78%" stopColor="#A95414" />
            <stop offset="100%" stopColor="#CA7226" />
          </linearGradient>
          <linearGradient id="tr-white" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DDD8CF" />
            <stop offset="32%" stopColor="#BFB9AF" />
            <stop offset="56%" stopColor="#DBD5CC" />
            <stop offset="78%" stopColor="#9A968E" />
            <stop offset="100%" stopColor="#BDB8B0" />
          </linearGradient>
          <linearGradient id="tr-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D7A36" />
            <stop offset="32%" stopColor="#135A26" />
            <stop offset="56%" stopColor="#1C7233" />
            <stop offset="78%" stopColor="#0D401B" />
            <stop offset="100%" stopColor="#17642B" />
          </linearGradient>

          {/* Soft vertical cloth fold lighting (creases & highlights) */}
          <linearGradient id="tr-folds" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.24" />
            <stop offset="14%" stopColor="#FFE0B8" stopOpacity="0.14" />
            <stop offset="30%" stopColor="#000000" stopOpacity="0.28" />
            <stop offset="48%" stopColor="#FFE8CC" stopOpacity="0.16" />
            <stop offset="68%" stopColor="#000000" stopOpacity="0.32" />
            <stop offset="84%" stopColor="#FFDDB5" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
          </linearGradient>

          {/* Subtle golden-hour backlight rim & ambient bottom shadow */}
          <linearGradient id="tr-dusk" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD9A3" stopOpacity="0.18" />
            <stop offset="22%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#05080F" stopOpacity="0.30" />
          </linearGradient>

          {/* Sleek dark anodized brushed-steel flagpole (horizontal + vertical fade) */}
          <linearGradient id="tr-pole" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1F252E" />
            <stop offset="35%" stopColor="#9AA3B2" />
            <stop offset="65%" stopColor="#4B5565" />
            <stop offset="100%" stopColor="#12161D" />
          </linearGradient>
          <linearGradient id="tr-pole-fade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <mask id="tr-pole-mask">
            <rect x="28" y="8" width="16" height="225" fill="url(#tr-pole-fade)" />
          </mask>

          {/* Subtle brass finial */}
          <radialGradient id="tr-finial" cx="35%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#E6C687" />
            <stop offset="55%" stopColor="#9E793B" />
            <stop offset="100%" stopColor="#3E2D12" />
          </radialGradient>

          {/* Soft cotton fabric grain + smooth gentle wind wave */}
          <filter id="tr-cloth-wave" x="-12%" y="-18%" width="128%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.032"
              numOctaves="2"
              seed="7"
              result="waveNoise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.011 0.028; 0.015 0.038; 0.011 0.028"
                dur="4.4s"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="waveNoise"
              scale="6.5"
              xChannelSelector="R"
              yChannelSelector="G"
              result="rippled"
            />
            <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#02050A" floodOpacity="0.55" />
          </filter>

          {/* Exact gentle breeze-curved 3:2 flag silhouette clip */}
          <clipPath id="tr-shape">
            <path d="M 38 22 C 74 14, 108 28, 146 21 C 176 15, 200 22, 218 18 L 218 106 C 198 111, 174 103, 146 109 C 108 117, 74 102, 38 110 Z" />
          </clipPath>
        </defs>

        {/* Tall atmospheric flagpole fading smoothly into the twilight sky */}
        <g mask="url(#tr-pole-mask)">
          <rect
            x="33.8"
            y="14"
            width="4.4"
            height="215"
            rx="1.8"
            fill="url(#tr-pole)"
          />
        </g>
        <circle cx="36" cy="11.5" r="4.8" fill="url(#tr-finial)" />
        <rect x="32.6" y="15.5" width="6.8" height="2.4" rx="1" fill="#8C6A2E" />

        {/* Subtle halyard rope along pole */}
        <path
          d="M 38.5 22 Q 39.2 66 38.5 110"
          fill="none"
          stroke="rgba(220,224,232,0.35)"
          strokeWidth="0.9"
        />

        {/* Realistic waving cloth body with dusk lighting & crease shading */}
        <g filter="url(#tr-cloth-wave)" className="hi-realistic-flag">
          <g clipPath="url(#tr-shape)">
            {/* Three dusk-lit cotton bands */}
            <rect x="34" y="10" width="190" height="40" fill="url(#tr-saffron)" />
            <rect x="34" y="50" width="190" height="30" fill="url(#tr-white)" />
            <rect x="34" y="80" width="190" height="42" fill="url(#tr-green)" />

            {/* Authentic 24-spoke Navy Blue Ashoka Chakra blended into fabric tone */}
            <g transform="translate(128, 65) skewY(-3) scale(0.95, 1)" opacity="0.92">
              <circle cx="0" cy="0" r="11.2" fill="none" stroke="#101D54" strokeWidth="1.7" />
              <circle cx="0" cy="0" r="2.0" fill="#101D54" />
              {spokes.map((deg) => (
                <line
                  key={deg}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="-10.8"
                  stroke="#101D54"
                  strokeWidth="0.82"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>

            {/* Realistic cloth crease folds & golden-hour dusk tint */}
            <rect x="34" y="10" width="190" height="114" fill="url(#tr-folds)" />
            <rect x="34" y="10" width="190" height="114" fill="url(#tr-dusk)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Intro loader featuring:
 * - Real Reliance MET City (Jhajjar) warehouse backdrop
 * - Dusk-lit realistic waving Tiranga blended into the twilight sky (loader only)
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

      {/* Realistic dusk-lit waving Indian National Flag — Loader only */}
      <RealisticDuskTiranga />

      {/* Subtle warm radial glow behind logo */}
      <div className="pointer-events-none relative h-0 w-0" aria-hidden="true">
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
