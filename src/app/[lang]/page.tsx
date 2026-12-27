import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeClient } from '@/components/HomeClient';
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
        ? 'हवेलिया इस्पात | स्टील, टीएमटी, पाइप, रूफिंग, सीमेंट व RMC (पैन-इंडिया सप्लाई)'
        : 'Havelia Ispat | Steel, TMT Bars, Pipes, Roofing, Cement & RMC — Pan India',
    description:
      lang === 'hi'
        ? '27+ वर्षों का विश्वास — झारसा (गुरुग्राम) व रिलायंस एमईटी सिटी (झज्जर) से 16+ प्रमुख ब्रांडों के टीएमटी, स्ट्रक्चरल स्टील, पाइप, प्लेट, कॉइल, रूफिंग, सीमेंट व आरएमसी की पैन-इंडिया सप्लाई।'
        : 'Authorized multi-brand stockist for TMT bars, structural steel, pipes, plates, coils, roofing sheets, cement, waterproofing & RMC — Pan-India warehouse dispatch from Jharsa (Gurugram) & MET City (Jhajjar).',
    alternates: {
      canonical: `${company.domain}/${lang}/`,
      languages: {
        en: `${company.domain}/en/`,
        hi: `${company.domain}/hi/`,
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const dict = getDictionary(lang);
  return <HomeClient lang={lang} dict={dict} />;
}

