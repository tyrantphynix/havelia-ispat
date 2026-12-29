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
        ? 'कट-बेंड टीएमटी व रिंग्स, पेवर ब्लॉक व रेडीमेड वॉल, प्रीकास्ट समाधान, एएसी ब्लॉक, फाइबर सीमेंट बोर्ड, रैपिकॉन पैनल, हीट इंसुलेशन व आरएमसी सहित हवेलिया इस्पात की 23+ मुख्य उत्पाद श्रेणियाँ देखें।'
        : 'Browse 23+ core steel, cut-and-bend TMT & stirrups, structural, roofing, cement, paver blocks, precast, AAC blocks, fiber cement boards, heat insulation, waterproofing & RMC product lines.',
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

