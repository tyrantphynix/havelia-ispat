import React from 'react';
import type { Brand } from '@/lib/data';

interface BrandTileProps {
  brand: Brand;
  compact?: boolean;
}

/**
 * Industrial partner brand tile.
 * - Moving marquee (`compact`): clean logo-only white pill plate so every official logo
 *   renders at full clarity and true brand colors in both Light and Dark modes.
 * - Catalog / Brands page: crisp logo plate with the brand name below.
 */
export function BrandTile({ brand, compact = false }: BrandTileProps) {
  if (compact) {
    return (
      <div
        title={brand.name}
        className="group relative flex h-[82px] w-[200px] items-center justify-center overflow-hidden rounded-xl border border-black/10 bg-white px-5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-industrial dark:border-white/15"
      >
        <span
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
          style={{ backgroundColor: brand.accent }}
          aria-hidden="true"
        />
        {brand.logoSrc ? (
          <img
            src={brand.logoSrc}
            alt={brand.name}
            loading="lazy"
            className="max-h-[52px] w-auto max-w-[156px] object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="font-display text-xl font-bold uppercase tracking-[0.06em] text-[#11161F]">
            {brand.shortCode}
          </span>
        )}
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
