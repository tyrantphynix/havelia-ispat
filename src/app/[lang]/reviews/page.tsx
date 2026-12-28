import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/MotionPrimitives';
import { ReviewsClient } from '@/components/ReviewsClient';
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
    title: lang === 'hi' ? 'ग्राहक समीक्षा व फ़ीडबैक' : 'Reviews & Customer Feedback',
    description:
      lang === 'hi'
        ? 'हवेलिया इस्पात ट्रेडिंग प्रा. लि. के साथ अपना अनुभव साझा करें या गूगल पर हमारी समीक्षा देखें।'
        : 'Share your experience with Havelia Ispat Trading Pvt. Ltd. or read and post Google reviews for our Gurugram & Reliance MET City branches.',
    alternates: {
      canonical: `${company.domain}/${lang}/reviews/`,
      languages: { en: `${company.domain}/en/reviews/`, hi: `${company.domain}/hi/reviews/` },
    },
  };
}

export default async function ReviewsPage({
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
        eyebrow={dict.reviewsPage.eyebrow}
        title={dict.reviewsPage.title}
        subtitle={dict.reviewsPage.subtitle}
      />
      <section className="bg-canvas">
        <ReviewsClient lang={lang} dict={dict} />
      </section>
    </>
  );
}

