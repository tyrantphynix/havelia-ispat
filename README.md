# Havelia Ispat Trading Pvt. Ltd. — Website

Multi-page, bilingual (**English `/en/` & Hindi `/hi/`**), **Light & Dark Mode** Next.js website built with TypeScript, Tailwind CSS, Framer Motion, and static export (`output: 'export'`).

## Quick Start
```bash
npm install
npm run dev
# Build static production output into /out:
npm run build
```

## Where To Edit Content (No React Code Changes Needed)
All data lives in `src/data/`:
- `company.json` — Legal name, founding year (`1999`), domain (`haveliaispat.com`), email (`info@haveliaispat.com`), Director & Sales Office phones/WhatsApp, stats, and hours.
- `locations.json` — Both branches (**Reliance MET City, Jhajjar** & **Gurugram Jharsa Chowk**). Update the Gurugram street text/pin if needed after confirming `https://share.google/3mz2ngLLKIVlnVwDM`.
- `products.json` — All 16 product lines (bilingual titles/descriptions, indicative specs, brand IDs, images, default RFQ units).
- `brands.json` — All 16 partner brands. Add official PNG/SVG files to `public/images/brands/` and set `logoSrc` to replace typographic tiles automatically.
- `projects.json` — Supply gallery items. Replace `public/images/*.jpg` with real site photos anytime.
- `downloads.json` — PDF flyer cards pointing to `public/downloads/`. Replace starter PDFs with final print-designed brochures anytime.
- `locales/en.json` & `locales/hi.json` — 100% of UI labels and page copy in English & Hindi.

## Wiring the Email Inquiry Form
1. Create a free access key on [Web3Forms](https://web3forms.com/) using `info@haveliaispat.com` (250 free submissions/month).
2. Copy `.env.example` to `.env.local` (and add it in Vercel → Settings → Environment Variables) and set `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Rebuild & deploy. Even without a key, the form sends a complete formatted RFQ straight to WhatsApp.

## Deploying for ₹0
Because `next.config.ts` uses `output: 'export'`, the `out/` folder contains 100% static HTML/CSS/JS ready for **Vercel**, **Cloudflare Pages**, **Netlify**, or any standard **cPanel / Hostinger** web host.

