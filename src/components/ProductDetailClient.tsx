'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calculator,
  Check,
  CheckCircle2,
  MessageCircle,
  Plus,
} from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { BrandTile } from './BrandTile';
import { ProductCard } from './ProductCard';
import {
  QUOTE_UNITS,
  type Brand,
  type Product,
  type QuoteUnit,
} from '@/lib/data';
import { buildRfqMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

export function ProductDetailClient({
  product,
  productBrands,
  related,
  lang,
  dict,
}: {
  product: Product;
  productBrands: Brand[];
  related: Product[];
  lang: Lang;
  dict: Dictionary;
}) {
  const { addItem, openDrawer } = useQuoteCart();
  const [qtyInput, setQtyInput] = useState('1');
  const [unit, setUnit] = useState<QuoteUnit>(product.defaultUnit);
  const [added, setAdded] = useState(false);

  const parsedQty = (() => {
    const n = parseFloat(qtyInput);
    return Number.isFinite(n) && n > 0 ? n : 1;
  })();

  const categoryLabel =
    product.badge?.[lang] ||
    dict.categories[product.category as keyof typeof dict.categories] ||
    product.category;

  const handleAdd = () => {
    addItem({
      id: `prod-${product.slug}`,
      slug: product.slug,
      name: product.name.en,
      nameHi: product.name.hi,
      quantity: parsedQty,
      unit,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const waUrl = buildWhatsAppUrl(
    buildRfqMessage({
      lang,
      items: [
        {
          name: product.name[lang],
          quantity: parsedQty,
          unit,
        },
      ],
    })
  );

  return (
    <div className="bg-canvas py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${lang}/products`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          {dict.common.backToProducts}
        </Link>

        {/* Hero Row */}
        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-industrial">
              <img
                src={product.image}
                alt={product.name[lang]}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-accent">
              {categoryLabel}
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.03] text-ink sm:text-5xl">
              {product.name[lang]}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {product.description[lang]}
            </p>

            {/* Quick Add Panel */}
            <div className="mt-7 rounded-2xl border border-line bg-surface p-5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                    {dict.productsPage.quantity}
                  </label>
                  <input
                    type="number"
                    min={0.1}
                    step="any"
                    inputMode="decimal"
                    value={qtyInput}
                    onChange={(e) => setQtyInput(e.target.value)}
                    onBlur={() => {
                      const n = parseFloat(qtyInput);
                      if (!Number.isFinite(n) || n <= 0) setQtyInput('1');
                    }}
                    className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm font-semibold text-ink focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                    {dict.productsPage.unit}
                  </label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as QuoteUnit)}
                    className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm font-semibold text-ink focus:border-accent focus:outline-none"
                  >
                    {QUOTE_UNITS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition ${
                    added ? 'bg-[#1F9D55]' : 'bg-accent hover:bg-accent-hover'
                  }`}
                >
                  {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {added ? dict.common.addedToQuote : dict.common.addToQuote}
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1F9D55] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#198246]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {dict.common.sendWhatsApp}
                </a>
              </div>

              {added && (
                <button
                  type="button"
                  onClick={openDrawer}
                  className="mt-3 text-xs font-semibold text-accent hover:underline"
                >
                  → {dict.quoteDrawer.title}
                </button>
              )}
            </div>

            {product.calculatorType !== 'none' && (
              <Link
                href={`/${lang}/calculator?tab=${product.calculatorType}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
              >
                <Calculator className="h-4 w-4" />
                {dict.productsPage.needWeightCalc}
              </Link>
            )}
          </div>
        </div>

        {/* Specs + Applications */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold uppercase text-ink">
              {dict.productsPage.referenceSpecs}
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-line">
                  {product.specs.map((spec) => (
                    <tr key={spec.label.en}>
                      <th className="w-2/5 bg-subtle/60 px-4 py-3.5 font-semibold text-ink">
                        {spec.label[lang]}
                      </th>
                      <td className="px-4 py-3.5 text-muted">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted">{dict.common.indicativeNote}</p>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold uppercase text-ink">
              {dict.productsPage.keyApplications}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {product.applications[lang].map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Available Brands */}
        {(productBrands.length > 0 || (product.extraBrands && product.extraBrands.length > 0)) && (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-bold uppercase text-ink">
              {dict.productsPage.availableBrands}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {productBrands.map((brand) => (
                <Link key={brand.id} href={`/${lang}/products?brand=${brand.id}`}>
                  <BrandTile brand={brand} />
                </Link>
              ))}
              {product.extraBrands?.map((eb) => (
                <div
                  key={eb.name}
                  className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface p-5"
                >
                  <span
                    className="absolute left-0 top-0 h-full w-1"
                    style={{ backgroundColor: eb.accent || '#475569' }}
                    aria-hidden="true"
                  />
                  <div className="pl-2">
                    <div className="font-display text-xl font-bold uppercase leading-tight text-ink">
                      {eb.name}
                    </div>
                    {eb.note && (
                      <div className="mt-1 text-xs font-medium text-muted">
                        {eb.note[lang]}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-line pt-12">
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              {dict.productsPage.relatedProducts}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} lang={lang} dict={dict} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

