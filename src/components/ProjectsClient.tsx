'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  MapPin,
  Maximize2,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { clients, projects } from '@/lib/data';
import type { Dictionary, Lang } from '@/lib/i18n';

const PROJECT_KEYS = ['all', 'industrial', 'commercial', 'residential', 'bulk-supply'] as const;

export function ProjectsClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [filter, setFilter] = useState<string>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [clientQuery, setClientQuery] = useState('');

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const filteredClients = clients.names.filter((c) =>
    c.toLowerCase().includes(clientQuery.trim().toLowerCase())
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visible.length]);

  const activeItem = lightboxIdx !== null ? visible[lightboxIdx] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Highlights Strip: Pan India + RMC */}
      <div className="mb-10 grid gap-4 md:grid-cols-2">
        <div className="flex items-start gap-4 rounded-2xl border border-accent/35 bg-accent-soft/60 p-5 dark:bg-accent-soft">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
            <Globe2 className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-xl font-bold uppercase tracking-wide text-ink">
              {clients.panIndiaBadge[lang]}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {lang === 'hi'
                ? 'कंपनी वेयरहाउस से सीधे पूरे भारत में प्रोजेक्ट ऑर्डर की डिस्पैच (दिल्ली-एनसीआर में रिटेल सुविधा उपलब्ध)।'
                : 'Most project material is dispatched directly from company warehouses across India, with local retail available in Delhi-NCR.'}
            </p>
          </div>
        </div>

        <Link
          href={`/${lang}/products/rmc-ready-mix-concrete`}
          className="group flex items-start justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-accent hover:shadow-industrial"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-steel-deep text-[#FF7A2F]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-xl font-bold uppercase tracking-wide text-ink group-hover:text-accent">
                {lang === 'hi' ? 'आरएमसी (रेडी मिक्स कंक्रीट)' : 'RMC (Ready Mix Concrete)'}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {clients.rmcCallout[lang]}
              </p>
            </div>
          </div>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-accent transition group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Satisfied Clients Directory */}
      <section className="mb-16 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-0.5 w-6 bg-accent" />
              {lang === 'hi' ? 'विश्वसनीय ग्राहक सूची' : 'Clientele & Partnerships'}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
              {clients.headline[lang]}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              {clients.subheadline[lang]}
            </p>
          </div>
          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={clientQuery}
              onChange={(e) => setClientQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'क्लाइंट नाम खोजें...' : 'Filter client list...'}
              className="w-full rounded-xl border border-line bg-canvas py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((clientName) => (
            <div
              key={clientName}
              className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-semibold text-ink transition hover:border-accent/50"
            >
              <Building2 className="h-4 w-4 shrink-0 text-accent" />
              <span>{clientName}</span>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-sm font-semibold italic text-muted">
          {clients.moreText[lang]}
        </p>
      </section>

      {/* Supply Gallery Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {PROJECT_KEYS.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setFilter(key);
                  setLightboxIdx(null);
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'text-white'
                    : 'border border-line bg-surface text-ink/80 hover:border-accent/60'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="proj-cat-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">
                  {dict.projectCategories[key as keyof typeof dict.projectCategories]}
                </span>
              </button>
            );
          })}
        </div>
        <span className="text-xs text-muted">{dict.projectsPage.clickToExpand}</span>
      </div>

      {/* Photo Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-industrial"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-subtle">
              <img
                src={item.image}
                alt={item.title[lang]}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/35">
                <span className="scale-90 rounded-full bg-black/70 p-2.5 text-white opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                  <Maximize2 className="h-5 w-5" />
                </span>
              </div>
              <span className="absolute left-3 top-3 rounded-md bg-steel-deep/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                {dict.projectCategories[item.category as keyof typeof dict.projectCategories]}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                <MapPin className="h-3.5 w-3.5" />
                {item.location[lang]}
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold uppercase leading-tight text-ink">
                {item.title[lang]}
              </h3>
              <p className="mt-2 text-sm text-muted">{item.scope[lang]}</p>
            </div>
          </button>
        ))}
      </div>

      <p className="mt-10 rounded-xl border border-line bg-subtle/70 px-4 py-3 text-xs text-muted">
        {dict.projectsPage.noteBanner}
      </p>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={dict.projectsPage.close}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + visible.length) % visible.length);
              }}
              aria-label="Previous"
              className="absolute left-3 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#121823]"
            >
              <img
                src={activeItem.image}
                alt={activeItem.title[lang]}
                className="max-h-[70vh] w-full bg-black object-contain"
              />
              <div className="p-5 text-white">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#FF9D66]">
                  {activeItem.location[lang]} • {lightboxIdx + 1}/{visible.length}
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase">
                  {activeItem.title[lang]}
                </h3>
                <p className="mt-1 text-sm text-white/75">{activeItem.scope[lang]}</p>
                <p className="mt-1 text-[11px] text-white/50">{activeItem.note[lang]}</p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % visible.length);
              }}
              aria-label="Next"
              className="absolute right-3 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
