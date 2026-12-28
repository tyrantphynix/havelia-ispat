'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';
import type { Product } from '@/lib/data';
import type { Dictionary, Lang } from '@/lib/i18n';

export function ProductCard({
  product,
  lang,
  dict,
}: {
  product: Product;
  lang: Lang;
  dict: Dictionary;
}) {
  const { addItem } = useQuoteCart();
  const [justAdded, setJustAdded] = useState(false);

  const categoryLabel =
    product.badge?.[lang] ||
    dict.categories[product.category as keyof typeof dict.categories] ||
    product.category;
  const brandCount = product.brands.length + (product.extraBrands?.length || 0);

  const handleAdd = () => {
    addItem({
      id: `prod-${product.slug}`,
      slug: product.slug,
      name: product.name.en,
      nameHi: product.name.hi,
      quantity: 1,
      unit: product.defaultUnit,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-industrial">
      <Link
        href={`/${lang}/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-subtle"
      >
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70" />
        <span className="absolute left-3 top-3 rounded-md bg-steel-deep/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {categoryLabel}
        </span>
        {brandCount > 0 && (
          <span className="absolute bottom-3 right-3 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-bold text-[#11161F]">
            {brandCount} {lang === 'hi' ? 'ब्रांड' : brandCount === 1 ? 'Brand' : 'Brands'}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/${lang}/products/${product.slug}`}>
          <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-tight text-ink transition group-hover:text-accent">
            {product.name[lang]}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
          {product.shortDescription[lang]}
        </p>

        <div className="mt-5 flex items-center gap-2.5 pt-3 border-t border-line/70">
          <Link
            href={`/${lang}/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-subtle px-3 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
          >
            {dict.common.viewSpecs}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition ${
              justAdded
                ? 'bg-[#1F9D55]'
                : 'bg-accent hover:bg-accent-hover'
            }`}
          >
            {justAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {justAdded ? dict.common.addedToQuote : dict.common.addToQuote}
          </button>
        </div>
      </div>
    </article>
  );
}

