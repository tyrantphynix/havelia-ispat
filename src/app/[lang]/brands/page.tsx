import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/MotionPrimitives';
import { BrandsClient } from '@/components/BrandsClient';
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
    title: lang === 'hi' ? '16+ अधिकृत साझेदार ब्रांड' : '16+ Authorized Partner Brands',
    description:
      lang === 'hi'
        ? 'जेएसडब्ल्यू, जिंदल, सेल, टाटा टिस्कॉन, एपीएल अपोलो, अल्ट्राटेक, अंबुजा, डॉ. फिक्सिट और फॉसरोक सहित 16+ ब्रांड।'
        : 'Explore 16+ authorized steel, pipe, cement & waterproofing brands stocked by Havelia Ispat.',
    alternates: {
      canonical: `${company.domain}/${lang}/brands/`,
      languages: { en: `${company.domain}/en/brands/`, hi: `${company.domain}/hi/brands/` },
    },
  };
}

export default async function BrandsPage({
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
        eyebrow={dict.brandsPage.eyebrow}
        title={dict.brandsPage.title}
        subtitle={dict.brandsPage.subtitle}
      />
      <section className="bg-canvas">
        <BrandsClient lang={lang} dict={dict} />
      </section>
    </>
  );
}

