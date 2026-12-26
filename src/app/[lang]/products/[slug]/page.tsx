import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import {
  company,
  getBrandsForProduct,
  getProductBySlug,
  getRelatedProducts,
  products,
} from '@/lib/data';
import { LOCALES, getDictionary, isValidLang } from '@/lib/i18n';

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    products.map((p) => ({
      lang,
      slug: p.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name[lang]} — ${company.shortName[lang]}`,
    description: product.shortDescription[lang],
    alternates: {
      canonical: `${company.domain}/${lang}/products/${slug}/`,
      languages: {
        en: `${company.domain}/en/products/${slug}/`,
        hi: `${company.domain}/hi/products/${slug}/`,
      },
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) notFound();
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const dict = getDictionary(lang);
  const productBrands = getBrandsForProduct(product);
  const related = getRelatedProducts(product, 3);

  return (
    <ProductDetailClient
      product={product}
      productBrands={productBrands}
      related={related}
      lang={lang}
      dict={dict}
    />
  );
}

