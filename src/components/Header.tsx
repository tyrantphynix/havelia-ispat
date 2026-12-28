'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, ShoppingBag, X, Phone } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { useTheme } from '@/context/ThemeContext';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { company } from '@/lib/data';
import type { Dictionary, Lang } from '@/lib/i18n';

interface HeaderProps {
  lang: Lang;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  const pathname = usePathname() || `/${lang}`;
  const { theme, toggleTheme } = useTheme();
  const { totalItems, openDrawer } = useQuoteCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const otherLang: Lang = lang === 'en' ? 'hi' : 'en';
  const switchedPath = (() => {
    const replaced = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${otherLang}`);
    return replaced.startsWith(`/${otherLang}`) ? replaced : `/${otherLang}`;
  })();

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.home, exact: true },
    { href: `/${lang}/products`, label: dict.nav.products },
    { href: `/${lang}/brands`, label: dict.nav.brands },
    { href: `/${lang}/calculator`, label: dict.nav.calculator },
    { href: `/${lang}/projects`, label: dict.nav.projects },
    { href: `/${lang}/reviews`, label: dict.nav.reviews },
    { href: `/${lang}/downloads`, label: dict.nav.downloads },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string, exact?: boolean) => {
    const clean = pathname.replace(/\/$/, '') || '/';
    const target = href.replace(/\/$/, '') || '/';
    return exact ? clean === target : clean === target || clean.startsWith(`${target}/`);
  };

  const handleLangClick = () => {
    try {
      localStorage.setItem('hi-lang', otherLang);
    } catch {
      // ignore
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-surface/92 shadow-sm backdrop-blur-md'
          : 'border-b border-line/70 bg-surface/85 backdrop-blur-md'
      }`}
    >
      {/* Top thin utility bar on desktop */}
      <div className="hidden border-b border-line/60 bg-steel-deep text-white/85 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-medium tracking-wide text-white/90">
              {company.shortName[lang]} • {dict.common.since} {company.foundedYear}
            </span>
            <span className="text-white/30">|</span>
            <span className="text-white/75">
              {lang === 'hi'
                ? 'गुरुग्राम एवं रिलायंस एमईटी सिटी (झज्जर)'
                : 'Gurugram & Reliance MET City (Jhajjar)'}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${company.contacts[0].phone}`}
              className="inline-flex items-center gap-1.5 transition hover:text-[#FF7A2F]"
            >
              <Phone className="h-3 w-3 text-[#FF7A2F]" />
              <span>
                {lang === 'hi' ? company.contacts[0].nameHi : company.contacts[0].name}:{' '}
                {company.contacts[0].phoneDisplay}
              </span>
            </a>
            <a
              href={`tel:${company.contacts[1].phone}`}
              className="hidden items-center gap-1.5 transition hover:text-[#FF7A2F] lg:inline-flex"
            >
              <Phone className="h-3 w-3 text-[#FF7A2F]" />
              <span>
                {lang === 'hi' ? company.contacts[1].nameHi : company.contacts[1].name}:{' '}
                {company.contacts[1].phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[70px] lg:px-8">
        <Link href={`/${lang}`} className="flex shrink-0 items-center gap-2.5">
          <LogoMark className="h-9 w-9 shrink-0" />
          <div className="leading-none">
            <div className="font-display text-xl font-bold uppercase tracking-[0.04em] text-ink">
              {company.shortName[lang]}
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              {lang === 'hi' ? 'ट्रेडिंग प्रा. लि.' : 'Trading Pvt. Ltd.'}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition ${
                  active
                    ? 'text-accent'
                    : 'text-ink/80 hover:bg-subtle hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    key={item.href}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute inset-x-2.5 bottom-0.5 h-0.5 origin-center rounded-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <Link
            href={switchedPath}
            onClick={handleLangClick}
            title={lang === 'en' ? 'हिंदी में देखें' : 'Switch to English'}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-line bg-subtle px-2.5 text-xs font-bold tracking-wide text-ink transition hover:border-accent/60 hover:text-accent"
          >
            <span className={lang === 'en' ? 'text-accent' : 'text-muted'}>EN</span>
            <span className="text-line">/</span>
            <span className={lang === 'hi' ? 'font-hindi text-accent' : 'font-hindi text-muted'}>
              हि
            </span>
          </Link>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-subtle text-ink transition hover:border-accent/60 hover:text-accent"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Quote Cart Button */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label={dict.nav.quoteCart}
            className="relative inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-3 text-xs font-semibold text-white transition hover:bg-accent-hover sm:px-3.5"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{dict.nav.quoteCart}</span>
            {totalItems > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-[#11161F]">
                {totalItems}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-subtle text-ink transition hover:border-accent/60 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile"
            className="overflow-hidden border-t border-line bg-surface xl:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6">
              {navLinks.map((item) => {
                const active = isActive(item.href, item.exact);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-accent-soft text-accent'
                        : 'text-ink hover:bg-subtle'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

