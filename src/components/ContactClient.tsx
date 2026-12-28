'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShoppingBag,
} from 'lucide-react';
import { useQuoteCart } from '@/context/QuoteCartContext';
import { InfoTooltip } from './InfoTooltip';
import { company, locations } from '@/lib/data';
import { buildRfqMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';

export function ContactClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const { items, notes, openDrawer, clearCart } = useQuoteCart();
  const [activeBranchId, setActiveBranchId] = useState<string>(locations[0].id);

  const [name, setName] = useState('');
  const [firm, setFirm] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const activeBranch = locations.find((l) => l.id === activeBranchId) || locations[0];

  const rfqText = buildRfqMessage({
    lang,
    branchName: activeBranch.name[lang],
    customerName: name.trim() || undefined,
    customerCompany: firm.trim() || undefined,
    customerPhone: phone.trim() || undefined,
    deliveryLocation: deliveryLocation.trim() || undefined,
    items: items.map((i) => ({
      name: lang === 'hi' && i.nameHi ? i.nameHi : i.name,
      quantity: i.quantity,
      unit: i.unit,
      note: i.note,
    })),
    extraMessage: message.trim() || undefined,
    notes: notes.trim() || undefined,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || phone.trim().replace(/\D/g, '').length < 8) {
      setErrorMsg(dict.contactPage.validationError);
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया सही ईमेल पता दर्ज करें।'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (!WEB3FORMS_KEY) {
      // No Web3Forms access key wired yet: smoothly open WhatsApp formatted RFQ & show note
      window.open(buildWhatsAppUrl(rfqText), '_blank', 'noopener,noreferrer');
      setStatus('success');
      return;
    }

    try {
      setStatus('submitting');
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Havelia Ispat Website',
          subject: `RFQ — ${activeBranch.shortName.en} — ${name.trim()}`,
          name: name.trim(),
          company: firm.trim(),
          phone: phone.trim(),
          ...(email.trim() ? { email: email.trim() } : {}),
          branch: activeBranch.name.en,
          deliveryLocation: deliveryLocation.trim(),
          message: rfqText,
          ...(botcheck ? { botcheck: true } : {}),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || 'Request failed');
      setStatus('success');
      setName('');
      setFirm('');
      setPhone('');
      setEmail('');
      setDeliveryLocation('');
      setMessage('');
      setBotcheck(false);
      clearCart();
    } catch {
      setStatus('error');
      setErrorMsg(
        lang === 'hi'
          ? 'ईमेल भेजने में समस्या आई। कृपया नीचे व्हाट्सऐप बटन से भेजें।'
          : 'Could not send email right now. Please tap WhatsApp below to send instantly.'
      );
    }
  };

  const inputClass =
    'w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Dual Location Cards + Switchable Live Map */}
      <div className="grid gap-6 lg:grid-cols-2">
        {locations.map((loc) => {
          const selected = loc.id === activeBranchId;
          return (
            <div
              key={loc.id}
              onClick={() => setActiveBranchId(loc.id)}
              className={`cursor-pointer rounded-2xl border p-6 transition ${
                selected
                  ? 'border-accent bg-surface shadow-industrial'
                  : 'border-line bg-surface/75 hover:border-accent/50'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
                      {loc.badge[lang]}
                    </span>
                    <h2 className="font-display text-2xl font-bold uppercase leading-tight text-ink">
                      {loc.name[lang]}
                    </h2>
                  </div>
                </div>
                {selected && (
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                    {lang === 'hi' ? 'चयनित' : 'Active'}
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-2 text-sm text-muted">
                <p className="flex items-start gap-2 text-ink">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{loc.address[lang]}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-accent" />
                  <span>{loc.hours[lang]}</span>
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-4">
                <a
                  href={loc.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-white hover:bg-accent-hover"
                >
                  {dict.common.openMap}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`tel:${loc.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink hover:border-accent"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {loc.phoneDisplay}
                </a>
                <a
                  href={`tel:${loc.altPhone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink hover:border-accent"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {loc.altPhoneDisplay}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Split: RFQ Form + Map / Direct Contacts */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* RFQ Form */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              {dict.contactPage.formTitle}
            </h2>
            <InfoTooltip
              title={lang === 'hi' ? 'कोटेशन फॉर्म — 3 आसान चरण' : 'Request a Quote — 3 Easy Steps'}
              steps={
                lang === 'hi'
                  ? [
                      'पसंदीदा शाखा (गुरुग्राम / झज्जर) चुनें।',
                      'नाम, फ़ोन नंबर और ईमेल भरें।',
                      'ईमेल या तुरंत व्हाट्सऐप पर भेजें।',
                    ]
                  : [
                      'Pick your dispatch branch above.',
                      'Enter your name, phone & email.',
                      'Hit Email or WhatsApp for live rates.',
                    ]
              }
              tip={
                lang === 'hi'
                  ? 'कोट लिस्ट के आइटम अपने-आप साथ जुड़ जाते हैं!'
                  : 'Items in your Quote List attach automatically!'
              }
            />
          </div>
          <p className="mt-1.5 text-sm text-muted">{dict.contactPage.formSubtitle}</p>

          {/* Attached Quote Cart summary */}
          <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink">
                <ShoppingBag className="h-4 w-4 text-accent" />
                {dict.contactPage.attachedItems} ({items.length})
                <InfoTooltip
                  title={lang === 'hi' ? 'कोट लिस्ट में कैसे जोड़ें' : 'Add Multiple Items'}
                  steps={
                    lang === 'hi'
                      ? [
                          'प्रोडक्ट पेज पर "+ कोट में जोड़ें" दबाएँ।',
                          'या स्टील कैलकुलेटर से अनुमान जोड़ें।',
                        ]
                      : [
                          'Tap "+ Add to Quote" on any product.',
                          'Or add estimates from the Steel Calculator.',
                        ]
                  }
                  tip={
                    lang === 'hi'
                      ? 'एक ही अनुरोध में सभी सामग्री के रेट पाएँ।'
                      : 'Get combined pricing for your full load in one go.'
                  }
                />
              </span>
              {items.length > 0 ? (
                <button
                  type="button"
                  onClick={openDrawer}
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  {lang === 'hi' ? 'संपादित करें' : 'Edit List'}
                </button>
              ) : (
                <Link
                  href={`/${lang}/products`}
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  + {dict.nav.products}
                </Link>
              )}
            </div>
            {items.length === 0 ? (
              <p className="mt-2 text-xs text-muted">{dict.contactPage.noAttached}</p>
            ) : (
              <ul className="mt-2.5 space-y-1 text-xs text-ink">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between gap-2">
                    <span className="truncate font-medium">
                      • {lang === 'hi' && item.nameHi ? item.nameHi : item.name}
                    </span>
                    <span className="shrink-0 font-bold text-accent">
                      {item.quantity} {item.unit}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {status === 'success' ? (
            <div className="mt-6 rounded-2xl border border-[#1F9D55]/40 bg-[#1F9D55]/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F9D55]" />
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-ink">
                {dict.contactPage.successTitle}
              </h3>
              <p className="mt-2 text-sm text-muted">{dict.contactPage.successBody}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-5 rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-accent"
              >
                {lang === 'hi' ? 'नया अनुरोध भेजें' : 'Send Another Inquiry'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Hidden honeypot checkbox for Web3Forms spam protection */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div>
                <label className={labelClass}>{dict.contactPage.preferredBranch}</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {locations.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setActiveBranchId(loc.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                        activeBranchId === loc.id
                          ? 'border-accent bg-accent-soft text-accent'
                          : 'border-line bg-canvas text-ink hover:border-accent/60'
                      }`}
                    >
                      {loc.shortName[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{dict.contactPage.name} *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.contactPage.phone} *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98xxx xxxxx"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{dict.contactPage.company}</label>
                  <input
                    type="text"
                    value={firm}
                    onChange={(e) => setFirm(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.contactPage.email} *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>{dict.contactPage.deliveryLocation}</label>
                <input
                  type="text"
                  value={deliveryLocation}
                  onChange={(e) => setDeliveryLocation(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'जैसे: सेक्टर 7B, रिलायंस एमईटी सिटी / गुरुग्राम'
                      : 'e.g., Sector 7B, Reliance MET City / Gurugram'
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>{dict.contactPage.message}</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={dict.contactPage.messagePlaceholder}
                  className={inputClass}
                />
              </div>

              {errorMsg && (
                <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-500">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(rfqText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1F9D55] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#198246]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {dict.contactPage.submitWhatsApp}
                </a>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white transition hover:bg-accent-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting'
                    ? dict.contactPage.submitting
                    : dict.contactPage.submitEmail}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Map + Direct Contacts Sidebar */}
        <div className="space-y-6 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="text-xs font-bold uppercase tracking-wider text-ink">
                {activeBranch.name[lang]}
              </div>
              <a
                href={activeBranch.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                {dict.common.openMap}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <iframe
              key={activeBranch.id}
              title={activeBranch.name[lang]}
              src={activeBranch.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
            />
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-ink">
              {dict.footer.directContact}
            </h3>
            <div className="mt-4 space-y-3">
              {company.contacts.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between rounded-xl border border-line bg-canvas p-3.5"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      {person.role[lang]}
                    </div>
                    <div className="text-sm font-bold text-ink">
                      {lang === 'hi' ? person.nameHi : person.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${person.phone}`}
                      aria-label={`Call ${person.name}`}
                      className="rounded-lg bg-accent p-2 text-white hover:bg-accent-hover"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    {person.whatsapp && (
                      <a
                        href={buildWhatsAppUrl(
                          lang === 'hi'
                            ? `नमस्ते ${person.nameHi} जी, मुझे कोटेशन चाहिए।`
                            : `Hello ${person.name}, I would like to request a quote.`,
                          person.whatsapp
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${person.name}`}
                        className="rounded-lg bg-[#1F9D55] p-2 text-white hover:bg-[#198246]"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2.5 rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" />
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

