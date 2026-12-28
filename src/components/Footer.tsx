import React from 'react';
import Link from 'next/link';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { company, locations } from '@/lib/data';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

export function Footer({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/products`, label: dict.nav.products },
    { href: `/${lang}/brands`, label: dict.nav.brands },
    { href: `/${lang}/calculator`, label: dict.nav.calculator },
    { href: `/${lang}/projects`, label: dict.nav.projects },
    { href: `/${lang}/reviews`, label: dict.nav.reviews },
    { href: `/${lang}/downloads`, label: dict.nav.downloads },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-line bg-steel-deep pb-24 text-white/85 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href={`/${lang}`} className="inline-flex items-center gap-3">
              <LogoMark className="h-11 w-11" />
              <div>
                <div className="font-display text-xl font-bold uppercase leading-tight tracking-wide text-white sm:text-2xl">
                  {company.footerDisplayName}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF7A2F]">
                  {dict.common.since} {company.foundedYear} • {company.tagline[lang]}
                </div>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {dict.footer.aboutText}
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-white/70">
              <Clock className="h-4 w-4 text-[#FF7A2F]" />
              <span>{company.hours[lang]}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              {dict.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 transition hover:text-[#FF7A2F]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Both Locations */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              {dict.footer.locations}
            </h3>
            <div className="mt-4 space-y-5 text-sm">
              {locations.map((loc) => (
                <div key={loc.id} className="space-y-1.5">
                  <div className="flex items-start gap-2 font-semibold text-white">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A2F]" />
                    <span>{loc.name[lang]}</span>
                  </div>
                  <p className="pl-6 text-xs leading-relaxed text-white/70">
                    {loc.address[lang]}
                  </p>
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-6 inline-flex items-center gap-1 text-xs font-medium text-[#FF7A2F] hover:underline"
                  >
                    {dict.common.openMap}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
              {dict.footer.directContact}
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              {company.contacts.map((person) => (
                <div
                  key={person.id}
                  className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#FF7A2F]">
                    {person.role[lang]}
                  </div>
                  <div className="mt-0.5 font-semibold text-white">
                    {lang === 'hi' ? person.nameHi : person.name}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`tel:${person.phone}`}
                      className="inline-flex items-center gap-1.5 text-sm text-white/85 transition hover:text-[#FF7A2F]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF7A2F]" />
                      {person.phoneDisplay}
                    </a>
                    {person.whatsapp && (
                      <a
                        href={buildWhatsAppUrl(
                          lang === 'hi'
                            ? `नमस्ते ${person.nameHi} जी, मुझे हवेलिया इस्पात से कोटेशन चाहिए।`
                            : `Hello ${person.name}, I would like to request a quote from Havelia Ispat.`,
                          person.whatsapp
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-[#1F9D55]/20 px-2 py-0.5 text-xs font-semibold text-[#5EE393] transition hover:bg-[#1F9D55] hover:text-white"
                      >
                        <MessageCircle className="h-3 w-3" />
                        {dict.common.whatsapp}
                      </a>
                    )}
                  </div>
                </div>
              ))}
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-[#FF7A2F]"
              >
                <Mail className="h-4 w-4 text-[#FF7A2F]" />
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6 lg:px-8">
          <div>
            © {year} {company.legalName}. {dict.footer.rights}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
            <span>{dict.footer.domainPending}</span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[0.78rem] text-white/60">
              <span>Designed &amp; built by</span>
              <a
                href="https://www.yawdtechnologies.com/"
                target="_blank"
                rel="noopener"
                title="YAWD Technologies — Web, App & AI Solutions"
                className="inline-flex items-center gap-[5px] leading-none transition-opacity duration-200 hover:opacity-85 hover:brightness-110"
              >
                <img
                  src="/images/yawd-logo.png"
                  alt="YAWD Technologies"
                  width={17}
                  height={17}
                  className="block h-[17px] w-auto translate-y-[1px] object-contain"
                />
                <span className="font-sans text-[0.82rem] font-extrabold tracking-[-0.03em]">
                  <span
                    style={{
                      backgroundImage: 'linear-gradient(135deg, #00B4FF 0%, #10E59A 100%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    yawd
                  </span>
                  <span style={{ color: '#F0F4F8' }}>technologies</span>
                  <span style={{ color: '#10E59A' }}>.</span>
                </span>
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

