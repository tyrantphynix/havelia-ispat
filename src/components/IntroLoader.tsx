'use client';

import React, { useEffect, useRef, useState } from 'react';

const SSR_SAFFRON_PATH =
  'M56,44 L71.1,43.7 L86.3,43.1 L101.3,42.4 L116.4,41.7 L131.6,41.1 L146.7,41.1 L162,41.6 L177.3,42.6 L192.7,44.2 L208.2,46 L223.8,47.8 L239.4,49.5 L255,50.7 L270.6,51.4 L286.1,51.6 L301.4,51.5 L316.6,51.1 L331.6,50.5 L346.4,49.8 L361,48.8 L361,115.9 L346.4,117.3 L331.6,118.3 L316.6,119.1 L301.4,119.7 L286.1,119.9 L270.6,119.7 L255,118.9 L239.4,117.6 L223.8,115.8 L208.2,113.7 L192.7,111.7 L177.3,110 L162,108.9 L146.7,108.3 L131.6,108.3 L116.4,108.8 L101.3,109.6 L86.3,110.4 L71.1,111 L56,111.3 Z';
const SSR_WHITE_PATH =
  'M56,111.3 L71.1,111 L86.3,110.4 L101.3,109.6 L116.4,108.8 L131.6,108.3 L146.7,108.3 L162,108.9 L177.3,110 L192.7,111.7 L208.2,113.7 L223.8,115.8 L239.4,117.6 L255,118.9 L270.6,119.7 L286.1,119.9 L301.4,119.7 L316.6,119.1 L331.6,118.3 L346.4,117.3 L361,115.9 L361,183 L346.4,184.7 L331.6,186.1 L316.6,187.2 L301.4,187.9 L286.1,188.2 L270.6,188 L255,187.1 L239.4,185.7 L223.8,183.7 L208.2,181.5 L192.7,179.3 L177.3,177.5 L162,176.2 L146.7,175.5 L131.6,175.5 L116.4,176 L101.3,176.8 L86.3,177.6 L71.1,178.3 L56,178.7 Z';
const SSR_GREEN_PATH =
  'M56,178.7 L71.1,178.3 L86.3,177.6 L101.3,176.8 L116.4,176 L131.6,175.5 L146.7,175.5 L162,176.2 L177.3,177.5 L192.7,179.3 L208.2,181.5 L223.8,183.7 L239.4,185.7 L255,187.1 L270.6,188 L286.1,188.2 L301.4,187.9 L316.6,187.2 L331.6,186.1 L346.4,184.7 L361,183 L361,250.1 L346.4,252.2 L331.6,253.9 L316.6,255.2 L301.4,256.1 L286.1,256.5 L270.6,256.3 L255,255.3 L239.4,253.7 L223.8,251.6 L208.2,249.2 L192.7,246.9 L177.3,244.9 L162,243.5 L146.7,242.7 L131.6,242.7 L116.4,243.1 L101.3,244 L86.3,244.8 L71.1,245.6 L56,246 Z';
const SSR_SPOKES = Array.from({ length: 24 }, (_, i) => i * 15);

/**
 * Fluid 60fps per-pixel wind-wave Indian National Flag (Tiranga) for IntroLoader.
 * Pairs an instant Frame-0 SSR SVG (exact same coordinates at t=0.8) underneath a
 * live HTML5 canvas so the flag appears simultaneously with the logo on first paint,
 * then hands off seamlessly to the 60fps fluid wave with zero pop-in.
 */
function RealisticDuskTiranga() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Logical canvas dimensions (tall enough for full sleek flagpole fade)
    const W = 400;
    const H = 360;
    canvas.width = W;
    canvas.height = H;

    // High-resolution offscreen cotton Tiranga texture (exact 3:2 Flag Code ratio)
    const texW = 330;
    const texH = 220;
    const texCanvas = document.createElement('canvas');
    texCanvas.width = texW;
    texCanvas.height = texH;
    const tctx = texCanvas.getContext('2d');
    if (!tctx) return;

    // 1. Subdued twilight-lit Flag Code bands (matches golden-hour dusk warehouse)
    const bandH = texH / 3;
    tctx.fillStyle = '#DD7E28'; // Dusk-lit India Saffron
    tctx.fillRect(0, 0, texW, bandH + 1);
    tctx.fillStyle = '#DCD7CE'; // Warm dusk ivory white
    tctx.fillRect(0, bandH, texW, bandH + 1);
    tctx.fillStyle = '#186E2F'; // Dusk-lit India Green
    tctx.fillRect(0, bandH * 2, texW, texH - bandH * 2);

    // 2. Very subtle top golden rim warmth & bottom ambient dusk falloff
    const vGrad = tctx.createLinearGradient(0, 0, 0, texH);
    vGrad.addColorStop(0, 'rgba(255, 224, 178, 0.14)');
    vGrad.addColorStop(0.28, 'rgba(255, 224, 178, 0)');
    vGrad.addColorStop(1, 'rgba(6, 10, 18, 0.24)');
    tctx.fillStyle = vGrad;
    tctx.fillRect(0, 0, texW, texH);

    // 3. Subtle woven cotton/khadi micro-texture (zero moire, adds realism)
    tctx.fillStyle = 'rgba(0, 0, 0, 0.025)';
    for (let y = 0; y < texH; y += 3) {
      tctx.fillRect(0, y, texW, 1);
    }
    tctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    for (let x = 0; x < texW; x += 4) {
      tctx.fillRect(x, 0, 1, texH);
    }

    // 4. Authentic 24-spoke Navy Blue Ashoka Chakra centered in white band
    const cx = texW / 2;
    const cy = texH / 2;
    const outerR = bandH * 0.415; // Flag Code standard ~75–83% of white band
    const innerR = outerR * 0.855;
    tctx.save();
    tctx.translate(cx, cy);
    tctx.strokeStyle = '#101D56';
    tctx.fillStyle = '#101D56';
    tctx.lineWidth = (outerR - innerR) * 0.92;
    tctx.beginPath();
    tctx.arc(0, 0, (outerR + innerR) / 2, 0, Math.PI * 2);
    tctx.stroke();

    // Central hub
    tctx.beginPath();
    tctx.arc(0, 0, outerR * 0.18, 0, Math.PI * 2);
    tctx.fill();

    // 24 crisp tapered spokes + rim beads
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI * 2) / 24;
      tctx.save();
      tctx.rotate(a);
      tctx.beginPath();
      tctx.moveTo(0, -outerR * 0.15);
      tctx.lineTo(1.55, -outerR * 0.56);
      tctx.lineTo(0, -innerR);
      tctx.lineTo(-1.55, -outerR * 0.56);
      tctx.closePath();
      tctx.fill();
      tctx.restore();

      // Tiny inner rim semi-bead midway between spokes
      const aMid = a + Math.PI / 24;
      tctx.beginPath();
      tctx.arc(Math.sin(aMid) * innerR, -Math.cos(aMid) * innerR, 1.45, 0, Math.PI * 2);
      tctx.fill();
    }
    tctx.restore();

    // Subtle dark stitched seam at the hoist edge (attached to pole)
    const hoistGrad = tctx.createLinearGradient(0, 0, 12, 0);
    hoistGrad.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
    hoistGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    tctx.fillStyle = hoistGrad;
    tctx.fillRect(0, 0, 12, texH);

    const texData = tctx.getImageData(0, 0, texW, texH).data;
    const frameImg = ctx.createImageData(W, H);
    const out = frameImg.data;

    // Flag anchor geometry inside canvas
    const flagLeft = 56;
    const flagTop = 44;
    const flagW = 304;
    const flagH = 202;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderFrame = (timeSec: number) => {
      // Clear output buffer
      out.fill(0);

      // Soft ambient drop shadow + crisp per-pixel travelling cloth warp
      for (let x = 0; x < W; x++) {
        const uRaw = (x - flagLeft) / flagW;
        if (uRaw < -0.02 || uRaw > 1.03) continue;

        // Slightly foreshorten the fly edge as the cloth curls toward the viewer
        const uClamped = Math.max(0, Math.min(1, uRaw));
        const curlX =
          Math.sin(uClamped * 5.2 - timeSec * 3.0) * 3.0 * Math.pow(uClamped, 1.3);
        const u = (x - flagLeft - curlX) / flagW;
        if (u < 0 || u > 1) continue;

        // Smooth pinned wave envelope: 0 at flagpole, fluidly rising toward fly edge
        const env = Math.pow(u, 1.18);
        const p1 = u * 5.2 - timeSec * 3.0;
        const p2 = u * 9.8 - timeSec * 4.55;
        const yWave = Math.sin(p1) * 14.5 * env + Math.sin(p2) * 3.2 * env;

        // Exact spatial slope drives silky 3D fold shadow & warm dusk crest sheen
        const slope = Math.cos(p1) * 0.34 * Math.pow(u, 0.72) + Math.cos(p2) * 0.11 * env;
        const shade = 1 + slope * 0.85; // ~0.68 in shadow valley, ~1.30 on sunlit crest
        const warmAdd = Math.max(0, slope) * 28; // subtle golden dusk rim warmth
        const coolAdd = Math.max(0, -slope) * 12;

        // Very slight organic vertical cloth stretch/billow at the fly edge
        const billow = 1 + Math.sin(p1 + 0.5) * 0.022 * env;
        const curH = flagH * billow;
        const topY = flagTop + yWave - (curH - flagH) * 0.5;
        const botY = topY + curH;

        // Soft feathered shadow directly underneath cloth (blends naturally into dusk sky)
        const shadowStart = Math.max(0, Math.floor(topY + 12));
        const shadowEnd = Math.min(H - 1, Math.ceil(botY + 20));
        for (let sy = shadowStart; sy <= shadowEnd; sy++) {
          const distBot = sy - botY;
          if (distBot < 0 && sy > topY + 12) continue;
          const fade = Math.max(0, 1 - Math.abs(distBot - 4) / 16) * 0.24 * Math.min(1, u * 3);
          if (fade <= 0.005) continue;
          const oi = (sy * W + x) * 4;
          out[oi] = 2;
          out[oi + 1] = 5;
          out[oi + 2] = 10;
          out[oi + 3] = Math.round(fade * 255);
        }

        // Anti-aliased horizontal cloth span with bilinear texture sampling
        const yMin = Math.max(0, Math.floor(topY - 1.5));
        const yMax = Math.min(H - 1, Math.ceil(botY + 1.5));
        const txF = u * (texW - 1);
        const tx0 = Math.floor(txF);
        const tx1 = Math.min(texW - 1, tx0 + 1);
        const fx = txF - tx0;

        for (let y = yMin; y <= yMax; y++) {
          // Smooth anti-aliased edge coverage (1.3px feather)
          const dTop = y - topY;
          const dBot = botY - y;
          let cov = 1;
          if (dTop < 1.3) cov = Math.min(cov, Math.max(0, (dTop + 0.5) / 1.8));
          if (dBot < 1.3) cov = Math.min(cov, Math.max(0, (dBot + 0.5) / 1.8));
          // Slight anti-alias on right fly edge
          const edgeRight = (1 - u) * flagW;
          if (edgeRight < 1.6) cov = Math.min(cov, Math.max(0, edgeRight / 1.6));
          if (cov <= 0.004) continue;

          // Subtle vertical wave ripple across fabric thickness for authentic drape
          const v = (y - topY) / curH;
          const rippleV = v + Math.sin(p1 + v * 2.2) * 0.006 * env;
          const tyF = Math.max(0, Math.min(texH - 1, rippleV * (texH - 1)));
          const ty0 = Math.floor(tyF);
          const ty1 = Math.min(texH - 1, ty0 + 1);
          const fy = tyF - ty0;

          const i00 = (ty0 * texW + tx0) * 4;
          const i10 = (ty0 * texW + tx1) * 4;
          const i01 = (ty1 * texW + tx0) * 4;
          const i11 = (ty1 * texW + tx1) * 4;

          const w00 = (1 - fx) * (1 - fy);
          const w10 = fx * (1 - fy);
          const w01 = (1 - fx) * fy;
          const w11 = fx * fy;

          const r = texData[i00] * w00 + texData[i10] * w10 + texData[i01] * w01 + texData[i11] * w11;
          const g = texData[i00 + 1] * w00 + texData[i10 + 1] * w10 + texData[i01 + 1] * w01 + texData[i11 + 1] * w11;
          const b = texData[i00 + 2] * w00 + texData[i10 + 2] * w10 + texData[i01 + 2] * w01 + texData[i11 + 2] * w11;

          const oi = (y * W + x) * 4;
          out[oi] = Math.min(255, Math.max(0, Math.round(r * shade + warmAdd - coolAdd * 0.3)));
          out[oi + 1] = Math.min(255, Math.max(0, Math.round(g * shade + warmAdd * 0.65 - coolAdd * 0.2)));
          out[oi + 2] = Math.min(255, Math.max(0, Math.round(b * shade + warmAdd * 0.25 + coolAdd * 0.2)));
          out[oi + 3] = Math.round(cov * 255);
        }
      }

      ctx.putImageData(frameImg, 0, 0);

      // Draw sleek dark brushed-steel flagpole & brass finial smoothly fading downward
      const poleX = flagLeft - 4;
      const poleW = 6.5;
      const poleGrad = ctx.createLinearGradient(poleX, 0, poleX + poleW, 0);
      poleGrad.addColorStop(0, '#1B212A');
      poleGrad.addColorStop(0.35, '#9BA5B5');
      poleGrad.addColorStop(0.65, '#4A5466');
      poleGrad.addColorStop(1, '#10141B');

      ctx.save();
      ctx.fillStyle = poleGrad;
      ctx.fillRect(poleX, 24, poleW, 330);

      // Fade bottom tip of flagpole seamlessly into the twilight sky using destination-out
      const fadeGrad = ctx.createLinearGradient(0, 260, 0, H);
      fadeGrad.addColorStop(0, 'rgba(0,0,0,0)');
      fadeGrad.addColorStop(1, 'rgba(0,0,0,1)');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = fadeGrad;
      ctx.fillRect(poleX - 4, 260, poleW + 8, H - 260);
      ctx.restore();

      // Subtle brass collar + dusk-lit finial sphere
      ctx.save();
      ctx.fillStyle = '#8F6C2F';
      ctx.fillRect(poleX - 2, 24, poleW + 4, 4);
      const finGrad = ctx.createRadialGradient(
        poleX + 2.2,
        17.5,
        1,
        poleX + poleW / 2,
        19.5,
        7.5
      );
      finGrad.addColorStop(0, '#ECD094');
      finGrad.addColorStop(0.55, '#9E793B');
      finGrad.addColorStop(1, '#3B2A10');
      ctx.fillStyle = finGrad;
      ctx.beginPath();
      ctx.arc(poleX + poleW / 2, 19.5, 6.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    renderFrame(0.8);
    setCanvasReady(true);

    if (prefersReduced) return;

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = 0.8 + (now - start) / 1000;
      renderFrame(elapsed);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute right-2 top-2 z-10 select-none sm:right-6 sm:top-4 md:right-10 md:top-6"
      aria-label="Indian National Flag"
      role="img"
    >
      <div className="relative h-auto w-[142px] sm:w-[180px] md:w-[214px]">
        {/* Instant Frame-0 SSR SVG — matches renderFrame(0.8) pixel-for-pixel so there is zero delay before hydration */}
        <svg
          viewBox="0 0 400 360"
          aria-hidden="true"
          className={`block h-auto w-full ${canvasReady ? 'opacity-0' : 'opacity-100'}`}
        >
          <defs>
            <linearGradient id="ssr-pole" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1B212A" />
              <stop offset="35%" stopColor="#9BA5B5" />
              <stop offset="65%" stopColor="#4A5466" />
              <stop offset="100%" stopColor="#10141B" />
            </linearGradient>
            <linearGradient id="ssr-pole-fade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="72%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask id="ssr-pole-mask">
              <rect x="48" y="20" width="16" height="335" fill="url(#ssr-pole-fade)" />
            </mask>
            <radialGradient id="ssr-finial" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#ECD094" />
              <stop offset="55%" stopColor="#9E793B" />
              <stop offset="100%" stopColor="#3B2A10" />
            </radialGradient>
            <linearGradient id="ssr-folds" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
              <stop offset="22%" stopColor="#FFE0B2" stopOpacity="0.12" />
              <stop offset="48%" stopColor="#000000" stopOpacity="0.18" />
              <stop offset="78%" stopColor="#FFE0B2" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path d={SSR_SAFFRON_PATH} fill="#DD7E28" />
          <path d={SSR_WHITE_PATH} fill="#DCD7CE" />
          <path d={SSR_GREEN_PATH} fill="#186E2F" />
          <g transform="translate(208.2, 147.6)">
            <circle cx="0" cy="0" r="26" fill="none" stroke="#101D56" strokeWidth="3.6" />
            <circle cx="0" cy="0" r="5" fill="#101D56" />
            {SSR_SPOKES.map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="0"
                x2="0"
                y2="-24.8"
                stroke="#101D56"
                strokeWidth="1.5"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
          <path d={SSR_SAFFRON_PATH} fill="url(#ssr-folds)" />
          <path d={SSR_WHITE_PATH} fill="url(#ssr-folds)" />
          <path d={SSR_GREEN_PATH} fill="url(#ssr-folds)" />
          <g mask="url(#ssr-pole-mask)">
            <rect x="52" y="24" width="6.5" height="330" fill="url(#ssr-pole)" />
          </g>
          <rect x="50" y="24" width="10.5" height="4" fill="#8F6C2F" />
          <circle cx="55.25" cy="19.5" r="6.8" fill="url(#ssr-finial)" />
        </svg>

        {/* Live 60fps fluid cloth-wave canvas swaps in immediately once hydrated */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 block h-full w-full ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ imageRendering: 'auto' }}
        />
      </div>
    </div>
  );
}

/**
 * Intro loader featuring:
 * - Real Reliance MET City (Jhajjar) warehouse backdrop
 * - Fluid 60fps dusk-lit waving Tiranga in the twilight sky (loader only)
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

      {/* Fluid realistic dusk-lit waving Indian National Flag — Loader only */}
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
