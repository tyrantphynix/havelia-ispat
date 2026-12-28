'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { BrandTile } from './BrandTile';
import { brands } from '@/lib/data';
import type { Dictionary, Lang } from '@/lib/i18n';

const GROUP_KEYS = ['all', 'steel-tmt', 'pipes-structural', 'cement', 'boards-panels', 'waterproofing'] as const;

export function BrandsClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [group, setGroup] = useState<string>('all');

  const visible = group === 'all' ? brands : brands.filter((b) => b.group === group);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap gap-2">
        {GROUP_KEYS.map((key) => {
          const active = group === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setGroup(key)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'text-white'
                  : 'border border-line bg-surface text-ink/80 hover:border-accent/60'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="brand-group-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">
                {dict.brandGroups[key as keyof typeof dict.brandGroups]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((brand) => (
          <div
            key={brand.id}
            className="flex flex-col rounded-2xl border border-line bg-surface p-4 transition hover:border-accent/60 hover:shadow-industrial"
          >
            <BrandTile brand={brand} />
            <p className="mt-4 flex-1 px-1 text-sm leading-relaxed text-muted">
              {brand.summary[lang]}
            </p>
            <Link
              href={`/${lang}/products?brand=${brand.id}`}
              className="mt-4 inline-flex items-center justify-between rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <span>{dict.brandsPage.viewProducts}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-10 rounded-xl border border-line bg-subtle/70 px-4 py-3 text-xs text-muted">
        {dict.brandsPage.logoSwapNote}
      </p>
    </div>
  );
}

