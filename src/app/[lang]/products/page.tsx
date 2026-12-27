import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/MotionPrimitives';
import { ProductsClient } from '@/components/ProductsClient';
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
        ? 'प्रोडक्ट कैटलॉग — स्टील, टीएमटी, पाइप, प्लेट व सीमेंट'
        : 'Products Catalog — Steel, TMT, Pipes, Plates, Roofing & Cement',
    description:
      lang === 'hi'
        ? 'आरएमसी सहित हवेलिया इस्पात की 17 मुख्य उत्पाद श्रेणियाँ देखें और सीधे कोट लिस्ट में जोड़ें।'
        : 'Browse 17 core steel, structural, roofing, hardware, cement, waterproofing & RMC product lines and build your combined RFQ quote list.',
    alternates: {
      canonical: `${company.domain}/${lang}/products/`,
      languages: {
        en: `${company.domain}/en/products/`,
        hi: `${company.domain}/hi/products/`,
      },
    },
  };
}

export default async function ProductsPage({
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
        eyebrow={dict.productsPage.eyebrow}
        title={dict.productsPage.title}
        subtitle={dict.productsPage.subtitle}
      />
      <section className="bg-canvas">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted">
              Loading catalog...
            </div>
          }
        >
          <ProductsClient lang={lang} dict={dict} />
        </Suspense>
      </section>
    </>
  );
}

