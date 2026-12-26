import React from 'react';
import type { Brand } from '@/lib/data';

interface BrandTileProps {
  brand: Brand;
  compact?: boolean;
}

/**
 * Industrial partner brand tile.
 * - Moving marquee (`compact`): shows the crisp brand title in front with the real brand logo
 *   styled subtly in the background (fading smoothly stronger on hover).
 * - Catalog / Brands page: displays the real brand logo cleanly on a crisp light plate so every
 *   brand color stays true in both Light and Dark modes.
 */
export function BrandTile({ brand, compact = false }: BrandTileProps) {
  if (compact) {
    return (
      <div className="group relative flex h-[78px] min-w-[230px] flex-col justify-center overflow-hidden rounded-xl border border-line bg-surface px-5 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-industrial">
        <span
          className="absolute left-0 top-0 z-20 h-full w-1 transition-all duration-300 group-hover:w-1.5"
          style={{ backgroundColor: brand.accent }}
          aria-hidden="true"
        />

        {/* Subtle brand logo watermark in tile background */}
        {brand.logoSrc && (
          <div
            className="pointer-events-none absolute inset-y-1 right-2 z-0 flex w-[62%] items-center justify-end overflow-hidden"
            aria-hidden="true"
          >
            <div className="flex h-full w-full items-center justify-center rounded-lg bg-white/0 px-2 transition-all duration-300 dark:bg-white/[0.06] dark:group-hover:bg-white/15">
              <img
                src={brand.logoSrc}
                alt=""
                loading="lazy"
                className="max-h-[54px] w-auto max-w-full object-contain opacity-[0.22] transition-all duration-300 group-hover:scale-105 group-hover:opacity-50 dark:opacity-[0.28] dark:brightness-125 dark:contrast-110 dark:group-hover:opacity-70"
              />
            </div>
          </div>
        )}

        {/* Smooth left fade so foreground text stays razor-sharp */}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-surface via-surface/85 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-20 pl-2 pr-6">
          <div className="font-display text-xl font-bold uppercase leading-tight tracking-[0.05em] text-ink">
            {brand.shortCode}
          </div>
          <div className="mt-0.5 truncate text-[11px] font-medium tracking-wide text-muted">
            {brand.name}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-industrial">
      <span
        className="absolute left-0 top-0 h-full w-1 transition-all duration-300 group-hover:w-1.5"
        style={{ backgroundColor: brand.accent }}
        aria-hidden="true"
      />
      {brand.logoSrc ? (
        <div className="ml-2 flex h-16 items-center justify-center rounded-lg bg-white px-4 py-2 ring-1 ring-black/5">
          <img
            src={brand.logoSrc}
            alt={brand.name}
            loading="lazy"
            className="max-h-12 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="pl-2">
          <div className="font-display text-2xl font-bold uppercase leading-none tracking-[0.06em] text-ink">
            {brand.shortCode}
          </div>
        </div>
      )}
      <div className="mt-3 pl-2">
        <div className="font-display text-lg font-bold uppercase leading-tight tracking-wide text-ink">
          {brand.name}
        </div>
      </div>
    </div>
  );
}
