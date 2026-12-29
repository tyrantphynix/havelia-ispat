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
    title: lang === 'hi' ? '21+ अधिकृत साझेदार ब्रांड' : '21+ Authorized Partner Brands',
    description:
      lang === 'hi'
        ? 'मैथन स्टील, जिंदल, जेएसडब्ल्यू, सेल, टाटा टिस्कॉन, कामधेनु, एपीएल अपोलो, अल्ट्राटेक, अंबुजा, बांगड़ सीमेंट, एवरेस्ट, एचआईएल, मैजिक्रीट, डॉ. फिक्सिट और फॉसरोक सहित 21+ ब्रांड।'
        : 'Explore 21+ authorized steel, pipe, cement, board, AAC block & waterproofing brands stocked by Havelia Ispat.',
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

