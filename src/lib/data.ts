import companyJson from '@/data/company.json';
import locationsJson from '@/data/locations.json';
import productsJson from '@/data/products.json';
import brandsJson from '@/data/brands.json';
import projectsJson from '@/data/projects.json';
import downloadsJson from '@/data/downloads.json';
import clientsJson from '@/data/clients.json';
import leadershipJson from '@/data/leadership.json';
import reviewsJson from '@/data/reviews.json';

export type QuoteUnit = 'MT' | 'Kg' | 'Pieces' | 'Bundles' | 'Bags' | 'Sheets';

export interface ProductSpec {
  label: { en: string; hi: string };
  value: string;
}

export interface ExtraBrand {
  name: string;
  accent?: string;
  note?: { en: string; hi: string };
}

export interface Product {
  slug: string;
  category: string;
  badge?: { en: string; hi: string };
  image: string;
  secondaryImage?: {
    src: string;
    alt: { en: string; hi: string };
    caption: { en: string; hi: string };
  };
  featured: boolean;
  defaultUnit: QuoteUnit;
  calculatorType: string;
  name: { en: string; hi: string };
  shortDescription: { en: string; hi: string };
  description: { en: string; hi: string };
  brands: string[];
  extraBrands?: ExtraBrand[];
  specs: ProductSpec[];
  applications: { en: string[]; hi: string[] };
  highlights?: {
    title: { en: string; hi: string };
    items: { en: string[]; hi: string[] };
  };
}

export interface Brand {
  id: string;
  name: string;
  shortCode: string;
  group: 'steel-tmt' | 'pipes-structural' | 'cement' | 'waterproofing' | 'boards-panels';
  origin: string;
  accent: string;
  logoSrc: string;
  logoScale?: 'md' | 'lg' | 'xl';
  summary: { en: string; hi: string };
  productSlugs: string[];
}

export interface BranchLocation {
  id: string;
  isPrimary: boolean;
  image?: string;
  badge: { en: string; hi: string };
  name: { en: string; hi: string };
  shortName: { en: string; hi: string };
  address: { en: string; hi: string };
  landmark: { en: string; hi: string };
  city: string;
  state: string;
  postalCode: string;
  phone: string;
  phoneDisplay: string;
  altPhone: string;
  altPhoneDisplay: string;
  hours: { en: string; hi: string };
  description: { en: string; hi: string };
  googleMapsUrl: string;
  embedUrl: string;
  serviceAreas: { en: string[]; hi: string[] };
}

export interface ProjectItem {
  id: string;
  category: string;
  badge?: { en: string; hi: string };
  image: string;
  location: { en: string; hi: string };
  title: { en: string; hi: string };
  scope: { en: string; hi: string };
  note: { en: string; hi: string };
}

export interface DownloadItem {
  id: string;
  category: { en: string; hi: string };
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  pages: string;
  file: string;
  fileSize: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  company?: string;
  city?: string;
  rating: number;
  date: string;
  text: string;
  source?: string;
  sample?: boolean;
}

export const company = companyJson;
export const locations = locationsJson as BranchLocation[];
export const products = productsJson as Product[];
export const brands = brandsJson as Brand[];
export const projects = projectsJson as ProjectItem[];
export const downloads = downloadsJson as DownloadItem[];
export const clients = clientsJson;
export const leadership = leadershipJson;
export const reviews = reviewsJson as { items: ReviewItem[] };

export const QUOTE_UNITS: QuoteUnit[] = ['MT', 'Kg', 'Pieces', 'Bundles', 'Bags', 'Sheets'];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getBrandById(id: string): Brand | undefined {
  return brands.find((b) => b.id === id);
}

export function getBrandsForProduct(product: Product): Brand[] {
  return product.brands
    .map((id) => getBrandById(id))
    .filter((b): b is Brand => Boolean(b));
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = products.filter(
    (p) => p.slug !== product.slug && p.category !== product.category && p.featured
  );
  return [...sameCategory, ...others].slice(0, limit);
}

