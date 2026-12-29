'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';
import { BrandTile } from './BrandTile';
import { ProductCard } from './ProductCard';
import { brands, company, leadership, locations, products, projects } from '@/lib/data';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

export function HomeClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 9);
  const featuredProjects = projects.slice(0, 4);
  const whyIcons = [ShieldCheck, MapPin, Layers, Truck];

  const waUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते हवेलिया इस्पात टीम, मुझे आज के स्टील व निर्माण सामग्री रेट चाहिए।'
      : 'Hello Havelia Ispat Team, please share today’s steel and construction material rates.'
  );

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0A0E14] text-white">
        <img
          src="/images/project-infra.jpg"
          alt="Havelia Ispat steel and construction infrastructure"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080B10]/95 via-[#0B1018]/80 to-[#0B1018]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0E14] to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 md:pb-28 md:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FF7A2F]/40 bg-[#FF7A2F]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFB07C] backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF7A2F]" />
              {dict.home.eyebrow}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className={`mt-5 font-display text-5xl font-bold uppercase tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem] ${
                lang === 'hi'
                  ? 'space-y-2 leading-[1.3] sm:leading-[1.28]'
                  : 'leading-[0.98]'
              }`}
            >
              <span className="block">{dict.home.heroTitleLine1}</span>
              <span className="block text-[#FF7A2F]">{dict.home.heroTitleLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              {dict.home.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href={`/${lang}/products`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8611A] px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-[#d25311]"
              >
                {dict.home.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${lang}/calculator`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Calculator className="h-4 w-4 text-[#FF7A2F]" />
                {dict.home.ctaSecondary}
              </Link>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/30 px-5 py-3.5 text-sm font-semibold text-white/90 backdrop-blur-sm transition hover:border-[#FF7A2F]/60 hover:text-white"
              >
                {dict.home.ctaQuote}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold uppercase tracking-wider text-white/75"
            >
              {[dict.home.heroBadge1, dict.home.heroBadge2, dict.home.heroBadge3].map((b) => (
                <span key={b} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#FF7A2F]" />
                  {b}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STATS TRUST BAR */}
      <section className="relative z-10 border-b border-line bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-line md:grid-cols-4 md:divide-y-0">
          {company.stats.map((stat, idx) => (
            <Reveal key={stat.label.en} delay={idx * 0.05} className="px-5 py-7 sm:px-8">
              <div className="font-display text-4xl font-bold leading-none text-accent sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-bold text-ink">{stat.label[lang]}</div>
              <div className="mt-0.5 text-xs text-muted">{stat.sub[lang]}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. AUTHORIZED BRANDS MARQUEE */}
      <section className="overflow-hidden border-b border-line bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.brandsEyebrow}
            title={dict.home.brandsTitle}
            subtitle={dict.home.brandsSubtitle}
            action={
              <Link
                href={`/${lang}/brands`}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                {dict.common.viewAll} ({brands.length})
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
        </div>

        <div className="marquee-wrap relative mt-6 overflow-hidden py-4">
          <div className="marquee-track gap-5 px-2.5">
            {[...brands, ...brands].map((brand, i) => (
              <Link
                key={`${brand.id}-${i}`}
                href={`/${lang}/products?brand=${brand.id}`}
                className="shrink-0"
              >
                <BrandTile brand={brand} compact />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.categoriesEyebrow}
            title={dict.home.categoriesTitle}
            subtitle={dict.home.categoriesSubtitle}
            action={
              <Link
                href={`/${lang}/products`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                {dict.common.viewAll} ({products.length}+)
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 0.05}>
                <ProductCard product={product} lang={lang} dict={dict} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE STEEL CALCULATOR BANNER */}
      <section className="border-y border-line bg-steel text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FF9D66]">
              <Calculator className="h-4 w-4" />
              {dict.home.calcBannerEyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl md:text-5xl">
              {dict.home.calcBannerTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              {dict.home.calcBannerText}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/calculator`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E8611A] px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:bg-[#d25311]"
              >
                {dict.home.calcBannerCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-sm">
              {[
                { label: '8 mm TMT', val: '0.395 kg/m' },
                { label: '10 mm TMT', val: '0.617 kg/m' },
                { label: '12 mm TMT', val: '0.889 kg/m' },
                { label: '16 mm TMT', val: '1.580 kg/m' },
                { label: '20 mm TMT', val: '2.469 kg/m' },
                { label: 'MS Plate (1m²×1mm)', val: '7.85 kg' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-3"
                >
                  <div className="text-[11px] font-medium uppercase tracking-wider text-white/65">
                    {row.label}
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#FF9D66]">
                    {row.val}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="blueprint-grid border-b border-line bg-canvas py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.whyEyebrow}
            title={dict.home.whyTitle}
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.whyItems.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-industrial"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. DUAL LOCATIONS SHOWCASE */}
      <section className="bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.locationsEyebrow}
            title={dict.home.locationsTitle}
            subtitle={dict.home.locationsSubtitle}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {locations.map((loc, idx) => (
              <Reveal
                key={loc.id}
                delay={idx * 0.08}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-canvas"
              >
                <div className="flex items-center justify-between border-b border-line bg-surface px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                        {loc.badge[lang]}
                      </span>
                      <h3 className="font-display text-2xl font-bold uppercase leading-none text-ink">
                        {loc.name[lang]}
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {loc.image && (
                    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
                      <img
                        src={loc.image}
                        alt={loc.name[lang]}
                        loading="lazy"
                        className="aspect-[16/8.5] w-full object-cover"
                      />
                    </div>
                  )}
                  <p className="flex items-start gap-2.5 text-sm font-medium text-ink">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{loc.address[lang]}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {loc.description[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {loc.serviceAreas[lang].map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-line">
                    <a
                      href={loc.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-white transition hover:bg-accent-hover"
                    >
                      {dict.common.openMap}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`tel:${loc.phone}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {loc.phoneDisplay}
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED SUPPLY GALLERY */}
      <section className="border-t border-line bg-canvas py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.projectsEyebrow}
            title={dict.home.projectsTitle}
            action={
              <Link
                href={`/${lang}/projects`}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                {dict.common.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProjects.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <Link
                  href={`/${lang}/projects`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <img
                    src={item.image}
                    alt={item.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF9D66]">
                      {item.location[lang]}
                    </div>
                    <div className="mt-0.5 font-display text-xl font-bold uppercase leading-tight">
                      {item.title[lang]}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8.5 LEADERSHIP & BEYOND BUSINESS TEASER */}
      <section className="border-t border-line bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-canvas p-7 sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  <span className="h-0.5 w-6 bg-accent" />
                  {leadership.beyondBusiness.eyebrow[lang]} • {leadership.chairman.eyebrow[lang]}
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
                  “{leadership.beyondBusiness.quote[lang]}”
                </h2>
                <p className="mt-4 text-sm font-semibold text-muted">
                  — {leadership.chairman.name[lang]}, {leadership.chairman.role[lang]}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href={`/${lang}/about#chairman-message`}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-accent-hover"
                >
                  {lang === 'hi' ? 'चेयरमैन का संदेश' : "Chairman's Message"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${lang}/about#beyond-business`}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
                >
                  {lang === 'hi' ? 'व्यवसाय से परे' : 'Beyond Business'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA BANNER */}
      <section className="relative overflow-hidden bg-[#101622] py-16 text-white md:py-20">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#FF7A2F]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF9D66]">
              {dict.home.finalCtaEyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight sm:text-4xl md:text-5xl">
              {dict.home.finalCtaTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              {dict.home.finalCtaText}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1F9D55] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#198246]"
            >
              <MessageCircle className="h-4 w-4" />
              {dict.common.sendWhatsApp}
            </a>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#E8611A] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#d25311]"
            >
              {dict.nav.getQuote}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

