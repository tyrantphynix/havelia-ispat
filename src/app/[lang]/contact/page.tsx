import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/MotionPrimitives';
import { ContactClient } from '@/components/ContactClient';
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
        ? 'संपर्क करें व कोटेशन लें — झारसा (गुरुग्राम) व एमईटी सिटी'
        : 'Contact & Request a Quote — Jharsa (Gurugram) & MET City',
    description:
      lang === 'hi'
        ? 'झारसा (गुरुग्राम) मुख्य कार्यालय व रिलायंस एमईटी सिटी (झज्जर) शाखा से पैन-इंडिया लाइव कोटेशन लें।'
        : 'Get Pan-India live steel, TMT, roofing, cement & RMC quotes from Havelia Ispat — Jharsa (Gurugram) Head Office & Reliance MET City (Jhajjar).',
    alternates: {
      canonical: `${company.domain}/${lang}/contact/`,
      languages: { en: `${company.domain}/en/contact/`, hi: `${company.domain}/hi/contact/` },
    },
  };
}

export default async function ContactPage({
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
        eyebrow={dict.contactPage.eyebrow}
        title={dict.contactPage.title}
        subtitle={dict.contactPage.subtitle}
      />
      <section className="bg-canvas">
        <ContactClient lang={lang} dict={dict} />
      </section>
    </>
  );
}

