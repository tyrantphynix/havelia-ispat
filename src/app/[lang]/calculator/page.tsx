import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/MotionPrimitives';
import { CalculatorClient } from '@/components/CalculatorClient';
import { company } from '@/lib/data';
import { getDictionary, isValidLang } from '@/lib/i18n';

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
        ? 'स्टील वज़न कैलकुलेटर — टीएमटी, प्लेट, पाइप, एंगल व चैनल'
        : 'Steel Weight Calculator — TMT, Plate, Pipe, Tube, Angle & Channel',
    description:
      lang === 'hi'
        ? 'टीएमटी सरिया, एमएस प्लेट, पाइप, ट्यूब, फ्लैट, एंगल और चैनल का अनुमानित वज़न तुरंत निकालें।'
        : 'Calculate nominal weight & tonnage for TMT bars, MS plates, pipes, tubes, flats, angles & ISMC channels and send directly on WhatsApp.',
    alternates: {
      canonical: `${company.domain}/${lang}/calculator/`,
      languages: {
        en: `${company.domain}/en/calculator/`,
        hi: `${company.domain}/hi/calculator/`,
      },
    },
  };
}

export default async function CalculatorPage({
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
        eyebrow={dict.calculatorPage.eyebrow}
        title={dict.calculatorPage.title}
        subtitle={dict.calculatorPage.subtitle}
      />
      <section className="bg-canvas">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted">
              Loading calculator...
            </div>
          }
        >
          <CalculatorClient lang={lang} dict={dict} />
        </Suspense>
      </section>
    </>
  );
}

