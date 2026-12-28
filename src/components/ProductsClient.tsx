'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductCard } from './ProductCard';
import { InfoTooltip } from './InfoTooltip';
import { brands, products } from '@/lib/data';
import type { Dictionary, Lang } from '@/lib/i18n';

const CATEGORY_KEYS = [
  'all',
  'steel-tmt',
  'structural',
  'pipes',
  'plates-coils',
  'roofing',
  'hardware',
  'cement',
  'precast-panels',
  'waterproofing',
] as const;

export function ProductsClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const searchParams = useSearchParams();
  const initialBrand = searchParams.get('brand') || 'all';
  const initialCategory = searchParams.get('category') || 'all';

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [activeBrand, setActiveBrand] = useState<string>(initialBrand);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const b = searchParams.get('brand');
    const c = searchParams.get('category');
    if (b) setActiveBrand(b);
    if (c) setActiveCategory(c);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeBrand !== 'all' && !p.brands.includes(activeBrand)) return false;
      if (q) {
        const hay = [
          p.name.en,
          p.name.hi,
          p.shortDescription.en,
          p.shortDescription.hi,
          p.category,
          ...p.brands.map((id) => brands.find((b) => b.id === id)?.name || ''),
          ...(p.extraBrands?.map((b) => b.name) || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, activeBrand, query]);

  const hasFilters = activeCategory !== 'all' || activeBrand !== 'all' || query.trim() !== '';

  const clearAll = () => {
    setActiveCategory('all');
    setActiveBrand('all');
    setQuery('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Search + Brand Filter */}
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.common.searchPlaceholder}
            className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-muted/80 focus:border-accent focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 sm:w-64">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-accent" />
          <select
            aria-label={dict.productsPage.brandFilterLabel}
            value={activeBrand}
            onChange={(e) => setActiveBrand(e.target.value)}
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm font-medium text-ink focus:border-accent focus:outline-none"
          >
            <option value="all">{dict.productsPage.allBrands}</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
          <InfoTooltip
            align="right"
            title={lang === 'hi' ? 'कोट लिस्ट ऐसे बनाएँ' : 'Build a Mixed-Load Quote'}
            steps={
              lang === 'hi'
                ? [
                    'श्रेणी या ब्रांड से उत्पाद चुनें।',
                    'हर आइटम पर "+ कोट में जोड़ें" दबाएँ।',
                    'ऊपर "कोट लिस्ट" खोलकर एक साथ भेजें।',
                  ]
                : [
                    'Filter by category or brand.',
                    'Tap "+ Add to Quote" on items you need.',
                    'Open "Quote List" above to send all at once.',
                  ]
            }
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {CATEGORY_KEYS.map((key) => {
          const active = activeCategory === key;
          const label = dict.categories[key as keyof typeof dict.categories] || key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveCategory(key)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'text-white'
                  : 'border border-line bg-surface text-ink/80 hover:border-accent/60 hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="prod-cat-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Count + Clear */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          {dict.productsPage.showingCount.replace('{count}', String(filtered.length))}
        </span>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            {dict.common.clearFilters}
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-line bg-surface px-6 py-16 text-center">
          <p className="text-base font-medium text-ink">{dict.common.noResults}</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            {dict.common.clearFilters}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} lang={lang} dict={dict} />
          ))}
        </div>
      )}

      <p className="mt-10 rounded-xl border border-line bg-subtle/70 px-4 py-3 text-xs leading-relaxed text-muted">
        {dict.common.indicativeNote}
      </p>
    </div>
  );
}

