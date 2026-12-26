import en from '@/data/locales/en.json';
import hi from '@/data/locales/hi.json';

export const LOCALES = ['en', 'hi'] as const;
export type Lang = (typeof LOCALES)[number];
export type Dictionary = typeof en;

export interface BilingualText {
  en: string;
  hi: string;
}

export function isValidLang(value: string): value is Lang {
  return value === 'en' || value === 'hi';
}

export function getDictionary(lang: Lang): Dictionary {
  return lang === 'hi' ? hi : en;
}

export function t(value: BilingualText, lang: Lang): string {
  return value[lang] || value.en;
}

