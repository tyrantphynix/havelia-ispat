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
    title: lang === 'hi' ? 'प्रोजेक्ट्स व क्लाइंट्स' : 'Projects & Trusted Clients',
    description:
      lang === 'hi'
        ? 'पैन-इंडिया इंडस्ट्रियल, कमर्शियल, आवासीय व बल्क स्टील सप्लाई तथा संतुष्ट क्लाइंट्स।'
        : 'Explore Pan-India industrial, commercial, residential, and bulk material supply projects and our satisfied builders, contractors & clients.',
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

