'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  Send,
  Star,
} from 'lucide-react';
import { locations, reviews } from '@/lib/data';
import { InfoTooltip } from './InfoTooltip';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { Dictionary, Lang } from '@/lib/i18n';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';

export function ReviewsClient({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [feedback, setFeedback] = useState('');
  const [consent, setConsent] = useState(true);
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const inputClass =
    'w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/75 focus:border-accent focus:outline-none';
  const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted';

  const summaryMsg =
    lang === 'hi'
      ? `नमस्ते हवेलिया इस्पात टीम,\n\n*ग्राहक समीक्षा / फ़ीडबैक*\nरेटिंग: ${rating}/5 स्टार\nनाम: ${name.trim() || '-'}\nकंपनी: ${companyName.trim() || '-'}\nशहर: ${city.trim() || '-'}\nफ़ीडबैक: ${feedback.trim() || '-'}`
      : `Hello Havelia Ispat Team,\n\n*Customer Review / Feedback*\nRating: ${rating}/5 Stars\nName: ${name.trim() || '-'}\nCompany: ${companyName.trim() || '-'}\nCity: ${city.trim() || '-'}\nFeedback: ${feedback.trim() || '-'}\nDisplay permission: ${consent ? 'Yes' : 'Private only'}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || feedback.trim().length < 5) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया अपना नाम और कम से कम एक छोटा संदेश लिखें।'
          : 'Please enter your name and share a short review or feedback message.'
      );
      return;
    }

    if (!WEB3FORMS_KEY) {
      window.open(buildWhatsAppUrl(summaryMsg), '_blank', 'noopener,noreferrer');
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
          from_name: 'Havelia Ispat Website — Review',
          subject: `Customer Review (${rating}★) — ${name.trim()}`,
          name: name.trim(),
          company: companyName.trim(),
          city: city.trim(),
          phone: phone.trim(),
          rating: `${rating} / 5`,
          publishConsent: consent ? 'Yes, may publish on website' : 'Keep private',
          message: summaryMsg,
          ...(botcheck ? { botcheck: true } : {}),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error(data?.message || 'Request failed');
      setStatus('success');
      setName('');
      setCompanyName('');
      setCity('');
      setPhone('');
      setFeedback('');
      setRating(5);
      setBotcheck(false);
    } catch {
      setStatus('error');
      setErrorMsg(
        lang === 'hi'
          ? 'अभी ईमेल भेजने में समस्या आई। कृपया नीचे व्हाट्सऐप बटन से भेजें।'
          : 'Could not send feedback right now. Please tap WhatsApp below to share it directly.'
      );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Top Trust Strip */}
      <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { val: '27+', lbl: lang === 'hi' ? 'वर्षों का विश्वास' : 'Years of Trust' },
          { val: '29+', lbl: lang === 'hi' ? 'प्रमुख क्लाइंट्स' : 'Featured Clients' },
          { val: '21+', lbl: lang === 'hi' ? 'साझेदार ब्रांड' : 'Partner Brands' },
          { val: 'Pan India', lbl: lang === 'hi' ? 'पैन इंडिया सप्लाई' : 'Project Supply' },
        ].map((stat) => (
          <div
            key={stat.lbl}
            className="rounded-2xl border border-line bg-surface px-5 py-5 text-center"
          >
            <div className="font-display text-3xl font-bold leading-none text-accent sm:text-4xl">
              {stat.val}
            </div>
            <div className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              {stat.lbl}
            </div>
          </div>
        ))}
      </div>

      {/* 1. VERIFIED CUSTOMER REVIEWS (MOVED UP) */}
      <section className="mb-14">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
            <MessageSquareQuote className="h-4 w-4" />
            {dict.reviewsPage.verifiedTitle}
          </div>
          <h2 className="mt-1.5 font-display text-3xl font-bold uppercase text-ink sm:text-4xl">
            {lang === 'hi' ? 'हमारे ग्राहकों का अनुभव' : 'What Our Customers Say'}
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/55 hover:shadow-industrial"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= item.rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-line'
                        }`}
                      />
                    ))}
                  </div>
                  {item.sample && (
                    <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted">
                      {lang === 'hi' ? 'नमूना' : 'Sample'}
                    </span>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">“{item.text}”</p>
              </div>
              <div className="mt-5 border-t border-line pt-3">
                <div className="text-sm font-bold text-ink">{item.name}</div>
                {(item.company || item.city) && (
                  <div className="mt-0.5 text-xs text-muted">
                    {[item.company, item.city].filter(Boolean).join(' • ')}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. SUBMIT A REVIEW OR FEEDBACK (MOVED DOWN) + GOOGLE REVIEWS SIDEBAR */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-3xl font-bold uppercase text-ink">
              {dict.reviewsPage.formTitle}
            </h2>
            <InfoTooltip
              title={lang === 'hi' ? 'अपनी समीक्षा साझा करें' : 'How Reviews Work'}
              steps={
                lang === 'hi'
                  ? [
                      '1 से 5 स्टार चुनें।',
                      'अपना नाम और छोटा अनुभव लिखें।',
                      'ईमेल या व्हाट्सऐप द्वारा भेजें।',
                    ]
                  : [
                      'Pick 1 to 5 stars.',
                      'Add your name & short feedback.',
                      'Submit straight to our team or WhatsApp.',
                    ]
              }
            />
          </div>
          <p className="mt-1.5 text-sm text-muted">{dict.reviewsPage.formSubtitle}</p>

          {status === 'success' ? (
            <div className="mt-6 rounded-2xl border border-[#1F9D55]/40 bg-[#1F9D55]/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#1F9D55]" />
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-ink">
                {dict.reviewsPage.successTitle}
              </h3>
              <p className="mt-2 text-sm text-muted">{dict.reviewsPage.successBody}</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-5 rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink hover:border-accent"
              >
                {lang === 'hi' ? 'अन्य फ़ीडबैक भेजें' : 'Share Another Review'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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

              {/* Interactive Star Rating */}
              <div>
                <label className={labelClass}>{dict.reviewsPage.ratingLabel}</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        aria-label={`${star} star`}
                        className="rounded-lg p-1 transition hover:scale-110"
                      >
                        <Star
                          className={`h-8 w-8 transition ${
                            filled
                              ? 'fill-[#F59E0B] text-[#F59E0B]'
                              : 'text-line'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-sm font-bold text-ink">{rating} / 5</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{dict.reviewsPage.nameLabel} *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.reviewsPage.companyLabel}</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{dict.reviewsPage.cityLabel}</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: गुरुग्राम / झज्जर' : 'e.g., Gurugram / Jhajjar'}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{dict.reviewsPage.phoneLabel}</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98xxx xxxxx"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>{dict.reviewsPage.messageLabel} *</label>
                <textarea
                  rows={4}
                  required
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder={dict.reviewsPage.messagePlaceholder}
                  className={inputClass}
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-muted">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-line accent-[#E8611A]"
                />
                <span>{dict.reviewsPage.consentLabel}</span>
              </label>

              {errorMsg && (
                <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-semibold text-red-500">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-white transition hover:bg-accent-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? dict.contactPage.submitting : dict.reviewsPage.submitBtn}
                </button>
                <a
                  href={buildWhatsAppUrl(summaryMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1F9D55] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#198246]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {dict.common.sendWhatsApp}
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Google Business Reviews + Client Link Sidebar */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent">
              <Star className="h-3.5 w-3.5 fill-current" />
              {dict.reviewsPage.googleTitle}
            </span>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {dict.reviewsPage.googleSubtitle}
            </p>
            <div className="mt-5 space-y-3">
              {locations.map((loc) => (
                <a
                  key={loc.id}
                  href={loc.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas p-4 transition hover:border-accent"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      {loc.badge[lang]}
                    </div>
                    <div className="truncate text-sm font-bold text-ink">
                      {loc.name[lang]}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span className="truncate">{loc.city}, {loc.state}</span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-accent" />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-accent/30 bg-accent-soft/50 p-6">
            <h3 className="font-display text-2xl font-bold uppercase text-ink">
              {lang === 'hi' ? 'हमारे संतुष्ट क्लाइंट्स देखें' : 'Explore Our Valued Clients'}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {lang === 'hi'
                ? 'पूरे भारत के 29+ प्रमुख बिल्डर्स, संस्थान और इंडस्ट्रियल क्लाइंट्स के साथ हमारी साझेदारी देखें।'
                : 'See 29+ featured builders, institutions, industrial plants & contractors served across India.'}
            </p>
            <Link
              href={`/${lang}/projects`}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white transition hover:bg-accent-hover"
            >
              {lang === 'hi' ? 'क्लाइंट सूची देखें' : 'View Client Directory'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
