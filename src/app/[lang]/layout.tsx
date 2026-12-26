import React from 'react';
import { notFound } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { QuoteDrawer } from '@/components/QuoteDrawer';
import { MobileActionBar } from '@/components/MobileActionBar';
import { company, locations } from '@/lib/data';
import { LOCALES, getDictionary, isValidLang } from '@/lib/i18n';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const dict = getDictionary(lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': locations.map((loc) => ({
      '@type': 'LocalBusiness',
      name: `${company.legalName} — ${loc.shortName.en}`,
      url: `${company.domain}/${lang}/`,
      telephone: loc.phone,
      email: company.email,
      foundingDate: String(company.foundedYear),
      address: {
        '@type': 'PostalAddress',
        streetAddress: loc.address.en,
        addressLocality: loc.city,
        addressRegion: loc.state,
        postalCode: loc.postalCode,
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Sa 09:00-19:00',
      hasMap: loc.googleMapsUrl,
    })),
  };

  return (
    <MotionConfig reducedMotion="user">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col">
        <Header lang={lang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
        <QuoteDrawer lang={lang} dict={dict} />
        <MobileActionBar lang={lang} dict={dict} />
      </div>
    </MotionConfig>
  );
}

