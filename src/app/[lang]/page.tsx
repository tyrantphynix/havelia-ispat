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
        ? 'हवेलिया इस्पात | स्टील, टीएमटी, पाइप, रूफिंग व सीमेंट सप्लायर (रिलायंस एमईटी सिटी व गुरुग्राम)'
        : 'Havelia Ispat | Steel, TMT Bars, Pipes, Roofing & Cement — MET City & Gurugram',
    description:
      lang === 'hi'
        ? '1999 से रिलायंस एमईटी सिटी (झज्जर) और गुरुग्राम में 16+ प्रमुख ब्रांडों के टीएमटी सरिया, स्ट्रक्चरल स्टील, पाइप, प्लेट, कॉइल, रूफिंग शीट्स और सीमेंट के अधिकृत स्टॉकिस्ट।'
        : 'Authorized multi-brand stockist for TMT steel bars, structural sections, hollow pipes, plates, coils, colour roofing sheets, cement & waterproofing in Reliance MET City (Jhajjar) & Gurugram.',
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

