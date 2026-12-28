import type { MetadataRoute } from 'next';
import { company, products } from '@/lib/data';
import { LOCALES } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/products',
    '/brands',
    '/calculator',
    '/projects',
    '/reviews',
    '/downloads',
    '/contact',
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const lang of LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${company.domain}/${lang}${route}/`,
        lastModified: new Date(),
        changeFrequency: route === '' || route === '/products' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : route === '/products' || route === '/calculator' ? 0.9 : 0.75,
      });
    }
    for (const product of products) {
      entries.push({
        url: `${company.domain}/${lang}/products/${product.slug}/`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }
  }

  return entries;
}

