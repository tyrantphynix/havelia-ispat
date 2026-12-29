import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { QuoteCartProvider } from '@/context/QuoteCartContext';
import { IntroLoader } from '@/components/IntroLoader';
import { company } from '@/lib/data';

const displayFont = localFont({
  src: [
    { path: '../fonts/barlow-condensed-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/barlow-condensed-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/barlow-condensed-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
});

const sansFont = localFont({
  src: '../fonts/inter-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-sans',
  display: 'swap',
});

const hindiFont = localFont({
  src: '../fonts/noto-sans-devanagari.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-hindi',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(company.domain),
  title: {
    default: 'Havelia Ispat Trading Pvt. Ltd. | Steel, TMT, Pipes & Cement Supplier',
    template: '%s | Havelia Ispat',
  },
  description:
    'Authorized multi-brand stockist of TMT steel bars, structural sections, hollow pipes, HR/CR plates, coils, colour roofing sheets, cement, waterproofing, precast solutions, AAC blocks, fiber cement boards, heat insulation & RMC — Pan India supply from Gurugram & Reliance MET City (Jhajjar).',
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('hi-theme');
    if (t === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    var p = window.location.pathname || '';
    document.documentElement.lang = (p === '/hi' || p.indexOf('/hi/') === 0) ? 'hi' : 'en';
  } catch(e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${sansFont.variable} ${hindiFont.variable} dark`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/havelia-logo-transparent.png"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/jhajjar-hub-golden.jpg"
          fetchPriority="high"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased selection:bg-accent selection:text-white">
        <IntroLoader />
        <ThemeProvider>
          <QuoteCartProvider>{children}</QuoteCartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

