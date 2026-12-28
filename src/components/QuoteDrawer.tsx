'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { InfoTooltip } from './InfoTooltip';
import { QUOTE_UNITS, type QuoteUnit } from '@/lib/data';
import { buildRfqMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

function CartQtyInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (qty: number) => void;
}) {
  const [text, setText] = useState(String(value));

  useEffect(() => {
    setText(String(value));
  }, [value]);

  return (
    <input
      type="number"
      min={0.1}
      step="any"
      inputMode="decimal"
      value={text}
      onChange={(e) => {
        const raw = e.target.value;
        setText(raw);
        const n = parseFloat(raw);
        if (Number.isFinite(n) && n > 0) onChange(n);
      }}
      onBlur={() => {
        const n = parseFloat(text);
        if (!Number.isFinite(n) || n <= 0) {
          setText(String(value));
        }
      }}
      className="w-16 bg-transparent text-center text-sm font-semibold text-ink focus:outline-none"
    />
  );
}

export function QuoteDrawer({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const {
    items,
    isOpen,
    closeDrawer,
    updateQty,
    updateUnit,
    removeItem,
    clearCart,
    notes,
    setNotes,
    toast,
  } = useQuoteCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeDrawer]);

  const waMessage = buildRfqMessage({
    lang,
    items: items.map((i) => ({
      name: lang === 'hi' && i.nameHi ? i.nameHi : i.name,
      quantity: i.quantity,
      unit: i.unit,
      note: i.note,
    })),
    notes: notes.trim() || undefined,
  });

  const waUrl = buildWhatsAppUrl(waMessage);

  return (
    <>
      {/* Added-to-cart toast */}
      <AnimatePresence>
        {toast && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-20 right-4 z-50 flex items-center gap-2.5 rounded-xl border border-accent/40 bg-steel-deep px-4 py-3 text-sm font-medium text-white shadow-xl md:bottom-6 md:right-6"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7A2F]" />
            <span className="max-w-[220px] truncate">{toast}</span>
            <span className="text-xs text-white/70">• {dict.common.addedToQuote}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label={dict.quoteDrawer.title}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-line bg-surface shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-start justify-between border-b border-line px-5 py-4">
                <div>
                  <h2 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-wide text-ink">
                    <ShoppingBag className="h-5 w-5 text-accent" />
                    {dict.quoteDrawer.title}
                    <InfoTooltip
                      title={lang === 'hi' ? 'संयुक्त कोटेशन टिप' : 'Combined RFQ'}
                      steps={
                        lang === 'hi'
                          ? [
                              'हर आइटम की मात्रा व इकाई यहीं बदलें।',
                              'एक क्लिक में व्हाट्सऐप या ईमेल भेजें।',
                            ]
                          : [
                              'Edit quantities & units (MT, Kg, Bags, Sheets).',
                              'Send everything in 1 WhatsApp or Email RFQ.',
                            ]
                      }
                    />
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">{dict.quoteDrawer.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close"
                  className="rounded-lg border border-line bg-subtle p-1.5 text-ink transition hover:border-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-subtle text-muted">
                      <Package className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold uppercase text-ink">
                      {dict.quoteDrawer.emptyTitle}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-muted">
                      {dict.quoteDrawer.emptyDesc}
                    </p>
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <Link
                        href={`/${lang}/products`}
                        onClick={closeDrawer}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
                      >
                        {dict.quoteDrawer.browseProducts}
                      </Link>
                      <Link
                        href={`/${lang}/calculator`}
                        onClick={closeDrawer}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-subtle px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent"
                      >
                        <Calculator className="h-4 w-4" />
                        {dict.quoteDrawer.openCalc}
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-line bg-canvas p-3.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-sm font-semibold text-ink">
                              {lang === 'hi' && item.nameHi ? item.nameHi : item.name}
                            </div>
                            {item.note && (
                              <div className="mt-0.5 text-xs text-muted">{item.note}</div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={dict.quoteDrawer.remove}
                            className="rounded p-1 text-muted transition hover:bg-subtle hover:text-red-500"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <div className="flex items-center rounded-lg border border-line bg-surface">
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.id, Math.max(1, Number((item.quantity - 1).toFixed(2))))
                              }
                              className="px-2 py-1.5 text-muted hover:text-ink"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <CartQtyInput
                              value={item.quantity}
                              onChange={(q) => updateQty(item.id, q)}
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.id, Number((item.quantity + 1).toFixed(2)))
                              }
                              className="px-2 py-1.5 text-muted hover:text-ink"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <select
                            value={item.unit}
                            onChange={(e) => updateUnit(item.id, e.target.value as QuoteUnit)}
                            className="min-w-[104px] rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink focus:border-accent focus:outline-none"
                          >
                            {QUOTE_UNITS.map((u) => (
                              <option key={u} value={u}>
                                {u}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}

                    <div className="pt-2">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                        {dict.quoteDrawer.notes}
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={dict.quoteDrawer.notesPlaceholder}
                        className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {items.length > 0 && (
                <div className="space-y-2.5 border-t border-line bg-surface px-5 py-4">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>
                      {items.length} {dict.quoteDrawer.items}
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="font-medium text-red-500 hover:underline"
                    >
                      {dict.quoteDrawer.clear}
                    </button>
                  </div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F9D55] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#198246]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {dict.quoteDrawer.sendWhatsApp}
                  </a>
                  <Link
                    href={`/${lang}/contact`}
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white transition hover:bg-accent-hover"
                  >
                    {dict.quoteDrawer.proceedForm}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

