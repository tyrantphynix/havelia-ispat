'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Globe2,
  MapPin,
  Maximize2,
  Search,
  Warehouse,
  X,
} from 'lucide-react';
import { clients, projects } from '@/lib/data';
import type { Dictionary, Lang } from '@/lib/i18n';

const PROJECT_KEYS = ['all', 'industrial', 'commercial', 'residential', 'bulk-supply'] as const;
const CLIENT_SECTOR_KEYS = ['all', 'infra', 'auto', 'institutions', 'corporate'] as const;

const SECTOR_STYLE: Record<string, string> = {
  infra: 'bg-[#E8611A]/15 text-[#C84E0E] dark:text-[#FF9D66] border-[#E8611A]/30',
  auto: 'bg-[#2563EB]/12 text-[#1D4ED8] dark:text-[#93C5FD] border-[#2563EB]/30',
  institutions: 'bg-[#16A34A]/12 text-[#15803D] dark:text-[#86EFAC] border-[#16A34A]/30',
  corporate: 'bg-[#7C3AED]/12 text-[#6D28D9] dark:text-[#C4B5FD] border-[#7C3AED]/30',
};

const SECTOR_BADGE_BG: Record<string, string> = {
  infra: 'bg-[#E8611A]/15 text-[#FF7A2F] border-[#E8611A]/30',
  auto: 'bg-[#2563EB]/15 text-[#60A5FA] border-[#2563EB]/30',
  institutions: 'bg-[#16A34A]/15 text-[#4ADE80] border-[#16A34A]/30',
  corporate: 'bg-[#7C3AED]/15 text-[#A78BFA] border-[#7C3AED]/30',
};

export function ProjectsClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [filter, setFilter] = useState<string>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [clientSector, setClientSector] = useState<string>('all');
  const [clientQuery, setClientQuery] = useState('');

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  const filteredClients = clients.items.filter((c) => {
    if (clientSector !== 'all' && c.sector !== clientSector) return false;
    const q = clientQuery.trim().toLowerCase();
    if (!q) return true;
    return `${c.name} ${c.location} ${c.summary}`.toLowerCase().includes(q);
  });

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
      {/* Redesigned Single Full-Width Pan-India Hero Banner */}
      <div className="relative mb-10 overflow-hidden rounded-2xl border border-accent/35 bg-[#0C121D] text-white shadow-industrial">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF7A2F]/18 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative h-1 w-full bg-gradient-to-r from-[#F46A16] via-[#FF8E47] to-[#C84E0E]" />

        <div className="relative grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
          <div className="flex items-start gap-4 lg:col-span-7">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FF7A2F]/40 bg-[#FF7A2F]/15 text-[#FF8E47]">
              <Globe2 className="h-7 w-7" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF9D66]">
                <Warehouse className="h-3.5 w-3.5" />
                {lang === 'hi' ? 'डायरेक्ट कंपनी वेयरहाउस डिस्पैच' : 'Direct Company Warehouse Dispatch'}
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase leading-tight tracking-wide text-white sm:text-4xl">
                {clients.panIndiaBadge[lang]}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
                {lang === 'hi'
                  ? 'अधिकांश प्रोजेक्ट ऑर्डर सीधे कंपनी वेयरहाउस से पूरे भारत में भेजे जाते हैं — और दिल्ली-एनसीआर में रिटेल सुविधा भी उपलब्ध है।'
                  : 'Most bulk project supplies are dispatched directly from company warehouses across India, with local retail supported across Delhi-NCR.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            {[
              { val: '29+', lbl: lang === 'hi' ? 'प्रमुख क्लाइंट्स' : 'Featured Clients' },
              { val: '27+', lbl: lang === 'hi' ? 'वर्षों का विश्वास' : 'Years of Trust' },
              { val: '2', lbl: lang === 'hi' ? 'प्रमुख केंद्र' : 'Strategic Hubs' },
            ].map((s) => (
              <div
                key={s.lbl}
                className="rounded-xl border border-white/12 bg-white/[0.06] px-3 py-4 text-center backdrop-blur-sm"
              >
                <div className="font-display text-3xl font-bold leading-none text-[#FF8E47] sm:text-4xl">
                  {s.val}
                </div>
                <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-wide text-white/75">
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upgraded Client & Project Portfolio Directory */}
      <section className="mb-16 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-0.5 w-6 bg-accent" />
              {lang === 'hi' ? 'विश्वसनीय ग्राहक व प्रोजेक्ट्स' : 'Clientele & Partnerships'}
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
              placeholder={lang === 'hi' ? 'नाम या शहर खोजें...' : 'Search name, city or sector...'}
              className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {/* Sector Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CLIENT_SECTOR_KEYS.map((key) => {
            const active = clientSector === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setClientSector(key)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-accent text-white shadow-sm'
                    : 'border border-line bg-canvas text-ink/80 hover:border-accent/60 hover:text-ink'
                }`}
              >
                {clients.categories[key as keyof typeof clients.categories][lang]}
              </button>
            );
          })}
        </div>

        {/* Rich Cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => {
            const sectorLabel =
              clients.categories[client.sector as keyof typeof clients.categories][lang];
            return (
              <article
                key={client.name}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:shadow-industrial"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-display text-lg font-bold tracking-wider ${
                        SECTOR_BADGE_BG[client.sector] || 'bg-accent/15 text-accent border-accent/30'
                      }`}
                    >
                      {client.initials}
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        SECTOR_STYLE[client.sector] || 'border-line bg-subtle text-muted'
                      }`}
                    >
                      {sectorLabel.split('&')[0].trim()}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.35rem] font-bold uppercase leading-tight tracking-tight text-ink transition group-hover:text-accent">
                    {client.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {client.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 border-t border-line/70 pt-3 text-xs font-medium text-ink/80">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="truncate">{client.location}</span>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm font-semibold italic text-muted">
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
