import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Download, FileText, MessageCircle } from 'lucide-react';
import { PageHeader, Reveal } from '@/components/MotionPrimitives';
import { company, downloads } from '@/lib/data';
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
    title: lang === 'hi' ? 'डाउनलोड व ब्रोशर' : 'Downloads & Brochures',
    description:
      lang === 'hi'
        ? 'हवेलिया इस्पात की कंपनी प्रोफाइल और उत्पाद संदर्भ PDF डाउनलोड करें।'
        : 'Download Havelia Ispat company profile and product reference PDF flyers for easy sharing.',
    alternates: {
      canonical: `${company.domain}/${lang}/downloads/`,
      languages: {
        en: `${company.domain}/en/downloads/`,
        hi: `${company.domain}/hi/downloads/`,
      },
    },
  };
}

export default async function DownloadsPage({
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
        eyebrow={dict.downloadsPage.eyebrow}
        title={dict.downloadsPage.title}
        subtitle={dict.downloadsPage.subtitle}
      />

      <section className="bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {downloads.map((doc, idx) => (
              <Reveal
                key={doc.id}
                delay={idx * 0.06}
                className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/60 hover:shadow-industrial"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                      <span className="text-accent">{doc.category[lang]}</span>
                      <span className="text-line">•</span>
                      <span className="text-muted">{doc.fileSize}</span>
                    </div>
                    <h2 className="mt-1 font-display text-2xl font-bold uppercase leading-tight text-ink">
                      {doc.title[lang]}
                    </h2>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {doc.description[lang]}
                </p>
                <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-4">
                  <a
                    href={doc.file}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-bold text-white transition hover:bg-accent-hover"
                  >
                    <Download className="h-4 w-4" />
                    {dict.common.downloadPdf}
                  </a>
                  <a
                    href={doc.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
                  >
                    {lang === 'hi' ? 'ब्राउज़र में खोलें' : 'Preview PDF'}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm text-muted">{dict.downloadsPage.downloadNote}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  lang === 'hi'
                    ? 'नमस्ते, कृपया लेटेस्ट प्राइस शीट / मिल टेस्ट सर्टिफिकेट साझा करें।'
                    : 'Hello, please share the latest price sheet / mill test certificate (MTC).'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1F9D55] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#198246]"
              >
                <MessageCircle className="h-4 w-4" />
                {dict.common.whatsapp}
              </a>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-ink hover:border-accent"
              >
                {dict.nav.contact}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

