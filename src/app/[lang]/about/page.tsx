import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  Flag,
  Globe2,
  Handshake,
  Heart,
  Layers,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import { PageHeader, Reveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { company, leadership, locations } from '@/lib/data';
import { getDictionary, isValidLang } from '@/lib/i18n';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  return {
    title:
      lang === 'hi'
        ? 'हमारे बारे में — नेतृत्व, विज़न व मूल्य'
        : 'About Us — Leadership, Vision & Values',
    description:
      lang === 'hi'
        ? 'हवेलिया इस्पात ट्रेडिंग प्रा. लि. का परिचय — श्री मुनीश राज गर्ग का संदेश, विज़न एवं भविष्य की योजनाएँ, व्यवसाय से परे मूल्य और पैन इंडिया सप्लाई।'
        : 'Learn about Havelia Ispat Trading Pvt. Ltd. — Chairman Munish Raj Garg’s message, vision, Beyond Business values, and Pan India supply from Gurugram & Reliance MET City (Jhajjar).',
    alternates: {
      canonical: `${company.domain}/${lang}/about/`,
      languages: { en: `${company.domain}/en/about/`, hi: `${company.domain}/hi/about/` },
    },
  };
}

const VISION_ICONS = [Globe2, Building2, Layers, Compass, Truck, Handshake];
const CORE_VALUE_ICONS = [ShieldCheck, Flag, Heart, Users, Leaf, Award];
const PRINCIPLE_ICONS = [Flag, Sparkles, Heart, Leaf, ShieldCheck, Users, Award];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <PageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        subtitle={dict.about.subtitle}
      />

      {/* Story + Real Jhajjar Warehouse Visual */}
      <section className="bg-canvas py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold uppercase leading-tight text-ink sm:text-4xl">
              {dict.about.storyTitle}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">{dict.about.storyP1}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{dict.about.storyP2}</p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {company.stats.map((s) => (
                <div key={s.label.en} className="rounded-xl border border-line bg-surface p-4">
                  <div className="font-display text-3xl font-bold text-accent">{s.value}</div>
                  <div className="mt-1 text-xs font-semibold text-ink">{s.label[lang]}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-industrial">
              <img
                src="/images/jhajjar-hub-golden.jpg"
                alt="Havelia Ispat Reliance MET City Jhajjar warehouse facility"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-surface">
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {locations[0].badge[lang]}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-ink">
                    {locations[0].shortName[lang]}
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                    {locations[1].badge[lang]}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-ink">
                    {locations[1].shortName[lang]}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHAIRMAN'S MESSAGE */}
      <section id="chairman-message" className="scroll-mt-24 border-y border-line bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={leadership.chairman.eyebrow[lang]}
            title={leadership.chairman.messageTitle[lang]}
          />
          <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-canvas p-6 sm:p-10">
            <Quote
              className="pointer-events-none absolute right-6 top-6 h-20 w-20 text-accent/10 sm:h-28 sm:w-28"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex flex-col items-start rounded-2xl border border-accent/30 bg-steel-deep p-6 text-white">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#FF7A2F]/40 bg-[#FF7A2F]/15 font-display text-3xl font-bold text-[#FF8E47]">
                    {leadership.chairman.initials}
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-bold uppercase leading-tight text-white">
                    {leadership.chairman.name[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#FF9D66]">
                    {leadership.chairman.role[lang]}
                  </p>
                  <div className="mt-6 flex w-full flex-col gap-2.5 border-t border-white/15 pt-5">
                    <a
                      href={`tel:${company.contacts[0].phone}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8611A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#d25311]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {company.contacts[0].phoneDisplay}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        lang === 'hi'
                          ? 'नमस्ते मुनीश राज गर्ग जी, मुझे हवेलिया इस्पात से कोटेशन चाहिए।'
                          : 'Hello Munish Raj Garg, I would like to request a quote from Havelia Ispat.',
                        company.contacts[0].whatsapp
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1F9D55] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#198246]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {dict.common.whatsapp}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-ink/90 sm:text-[15.5px] lg:col-span-8">
                {leadership.chairman.paragraphs[lang].map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <div className="border-t border-line pt-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {leadership.chairman.signoff[lang]}
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold uppercase text-ink">
                    {leadership.chairman.signoffName[lang]}
                  </div>
                  <div className="text-xs font-semibold text-accent">
                    {leadership.chairman.signoffRole[lang]}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISION & FUTURE PROJECTS */}
      <section id="vision" className="blueprint-grid scroll-mt-24 bg-canvas py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={leadership.vision.eyebrow[lang]}
            title={leadership.vision.title[lang]}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.vision.items.map((item, idx) => {
              const Icon = VISION_ICONS[idx % VISION_ICONS.length] || TrendingUp;
              return (
                <Reveal
                  key={item.title.en}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/55 hover:shadow-industrial"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight text-ink">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc[lang]}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* BEYOND BUSINESS — VALUES THAT DEFINE US */}
      <section id="beyond-business" className="scroll-mt-24 border-y border-line bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={leadership.beyondBusiness.eyebrow[lang]}
            title={leadership.beyondBusiness.title[lang]}
            subtitle={leadership.beyondBusiness.intro[lang]}
          />

          {/* Top Philosophy Quote */}
          <Reveal className="mb-10 rounded-2xl border border-accent/35 bg-accent-soft/50 p-6 sm:p-8">
            <p className="font-display text-2xl font-bold uppercase leading-snug text-ink sm:text-3xl">
              “{leadership.beyondBusiness.quote[lang]}”
            </p>
          </Reveal>

          {/* 7 Guiding Principles */}
          <h3 className="mb-5 font-display text-2xl font-bold uppercase tracking-wide text-ink">
            {leadership.beyondBusiness.principlesTitle[lang]}
          </h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {leadership.beyondBusiness.principles.map((p, idx) => {
              const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
              const isCenteredLast = p.num === '07';
              return (
                <Reveal
                  key={p.num}
                  delay={idx * 0.04}
                  className={`flex flex-col rounded-2xl border border-line bg-canvas p-6 transition hover:border-accent/55 hover:shadow-industrial ${
                    isCenteredLast
                      ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.625rem)] lg:col-span-1 lg:col-start-2 lg:max-w-none'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-3xl font-bold text-accent/40">
                      {p.num}
                    </span>
                  </div>
                  <div className="mt-4 font-hindi text-lg font-bold text-accent">
                    {p.hiLabel}
                  </div>
                  <h4 className="font-display text-xl font-bold uppercase leading-tight text-ink">
                    {p.enLabel}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.desc[lang]}</p>
                </Reveal>
              );
            })}
          </div>

          {/* A Philosophy For Life Banner */}
          <Reveal className="mt-10 overflow-hidden rounded-2xl border border-accent/40 bg-[#0C121D] p-7 text-center text-white shadow-industrial sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF9D66]">
              {leadership.beyondBusiness.philosophyTitle[lang]}
            </span>
            <p className="mx-auto mt-4 max-w-4xl font-hindi text-xl font-semibold leading-relaxed text-white sm:text-2xl">
              “{leadership.beyondBusiness.philosophyHindi}”
            </p>
            <p className="mx-auto mt-3 max-w-3xl text-sm italic text-white/75 sm:text-base">
              {leadership.beyondBusiness.philosophyEnglish}
            </p>
            <div className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#FF9D66]">
              — {leadership.chairman.signoffName[lang]} • {leadership.chairman.role[lang]}
            </div>
          </Reveal>

          {/* Our Core Values (6 items) */}
          <div className="mt-14">
            <SectionHeading
              eyebrow={leadership.coreValues.eyebrow[lang]}
              title={leadership.coreValues.title[lang]}
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.coreValues.items.map((v, idx) => {
                const Icon = CORE_VALUE_ICONS[idx % CORE_VALUE_ICONS.length];
                return (
                  <Reveal
                    key={v.title.en}
                    delay={idx * 0.04}
                    className="flex items-start gap-4 rounded-xl border border-line bg-canvas p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold uppercase leading-tight text-ink">
                        {v.title[lang]}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{v.desc[lang]}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline (1999 -> 2004 -> 2011 -> Growth -> Now) */}
      <section className="bg-canvas py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={dict.about.eyebrow} title={dict.about.timelineTitle} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {dict.about.timeline.map((step, idx) => (
              <Reveal
                key={step.year}
                delay={idx * 0.06}
                className="relative rounded-2xl border border-line bg-surface p-5"
              >
                <div className="font-display text-4xl font-bold text-accent">{step.year}</div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership / Direct Contacts */}
      <section className="blueprint-grid border-t border-line bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.teamEyebrow}
            title={dict.about.teamTitle}
            subtitle={dict.about.teamSubtitle}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {company.contacts.map((person, idx) => (
              <Reveal
                key={person.id}
                delay={idx * 0.08}
                className="flex flex-col rounded-2xl border border-line bg-canvas p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-steel-deep font-display text-3xl font-bold text-[#FF7A2F]">
                  {person.initials}
                </div>
                <div className="mt-4 flex-1 sm:mt-0">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    {person.role[lang]}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-bold uppercase text-ink">
                    {lang === 'hi' ? person.nameHi : person.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {person.bio[lang]}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={`tel:${person.phone}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-white transition hover:bg-accent-hover"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {person.phoneDisplay}
                    </a>
                    {person.whatsapp && (
                      <a
                        href={buildWhatsAppUrl(
                          lang === 'hi'
                            ? `नमस्ते ${person.nameHi} जी, मुझे हवेलिया इस्पात से कोटेशन चाहिए।`
                            : `Hello ${person.name}, I would like to request a quote from Havelia Ispat.`,
                          person.whatsapp
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1F9D55] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#198246]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {dict.common.whatsapp}
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries + Branches */}
      <section className="border-t border-line bg-canvas py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
              {dict.about.industriesTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {dict.about.industries.map((ind) => (
                <li
                  key={ind}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/${lang}/products`}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:bg-accent-hover"
            >
              {dict.home.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 lg:col-span-7">
            {locations.map((loc) => (
              <div
                key={loc.id}
                className="overflow-hidden rounded-2xl border border-line bg-surface"
              >
                {loc.image && (
                  <img
                    src={loc.image}
                    alt={loc.name[lang]}
                    loading="lazy"
                    className="aspect-[16/7.5] w-full object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
                    <Building2 className="h-4 w-4" />
                    {loc.badge[lang]}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-ink">
                    {loc.name[lang]}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{loc.address[lang]}</span>
                  </p>
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline"
                  >
                    {dict.common.openMap}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
