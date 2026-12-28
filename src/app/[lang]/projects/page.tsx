import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/MotionPrimitives';
import { ProjectsClient } from '@/components/ProjectsClient';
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
    title: lang === 'hi' ? 'क्लाइंट्स व प्रोजेक्ट्स' : 'Clients & Trusted Projects',
    description:
      lang === 'hi'
        ? 'पैन इंडिया सप्लाई तथा हमारे संतुष्ट बिल्डर्स, संस्थान व कॉन्ट्रैक्टर्स।'
        : 'Explore our satisfied homeowners, builders, institutions & contractors across India with Pan India supply.',
    alternates: {
      canonical: `${company.domain}/${lang}/projects/`,
      languages: { en: `${company.domain}/en/projects/`, hi: `${company.domain}/hi/projects/` },
    },
  };
}

export default async function ProjectsPage({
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
        eyebrow={dict.projectsPage.eyebrow}
        title={dict.projectsPage.title}
        subtitle={dict.projectsPage.subtitle}
      />
      <section className="bg-canvas">
        <ProjectsClient lang={lang} dict={dict} />
      </section>
    </>
  );
}

