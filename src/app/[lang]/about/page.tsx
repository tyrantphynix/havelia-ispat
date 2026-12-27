import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PageHeader, Reveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { company, locations } from '@/lib/data';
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
    title: lang === 'hi' ? 'हमारे बारे में — 27+ वर्षों का विश्वास' : 'About Us — 27+ Years of Trust',
    description:
      lang === 'hi'
        ? 'हवेलिया इस्पात ट्रेडिंग प्रा. लि. का परिचय — 1999 में कार्य की शुरुआत, 2004 में कंपनी स्थापना, झारसा (गुरुग्राम) व एमईटी सिटी (झज्जर) से पैन-इंडिया सप्लाई।'
        : 'Learn about Havelia Ispat Trading Pvt. Ltd. — started in 1999, formally incorporated in 2004, delivering Pan-India supplies from Jharsa (Gurugram) & Reliance MET City (Jhajjar).',
    alternates: {
      canonical: `${company.domain}/${lang}/about/`,
      languages: { en: `${company.domain}/en/about/`, hi: `${company.domain}/hi/about/` },
    },
  };
}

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

      {/* Story + Visual */}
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
                src="/images/warehouse-hub.jpg"
                alt="Havelia Ispat distribution hub"
                className="aspect-[16/10] w-full object-cover"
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

      {/* Timeline */}
      <section className="border-y border-line bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={dict.about.eyebrow} title={dict.about.timelineTitle} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {dict.about.timeline.map((step, idx) => (
              <Reveal
                key={step.year}
                delay={idx * 0.06}
                className="relative rounded-2xl border border-line bg-canvas p-6"
              >
                <div className="font-display text-4xl font-bold text-accent">{step.year}</div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="blueprint-grid bg-canvas py-16 md:py-20">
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
                className="flex flex-col rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8"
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
                    {person.whatsapp ? (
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
                    ) : (
                      <span className="inline-flex items-center rounded-lg border border-line bg-canvas px-3 py-2 text-xs font-medium text-muted">
                        {lang === 'hi'
                          ? 'केवल कॉल (व्हाट्सऐप: मुनीश गर्ग जी)'
                          : 'Calls only (WhatsApp: Munish Garg)'}
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries + Branches */}
      <section className="border-t border-line bg-surface py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
              {dict.about.industriesTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {dict.about.industries.map((ind) => (
                <li
                  key={ind}
                  className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-semibold text-ink"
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
                className="rounded-2xl border border-line bg-canvas p-6"
              >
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
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

