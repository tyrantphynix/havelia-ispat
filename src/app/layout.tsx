import type { Metadata } from 'next';
import { Barlow_Condensed, Inter, Noto_Sans_Devanagari } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { QuoteCartProvider } from '@/context/QuoteCartContext';
import { company } from '@/lib/data';

const displayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sansFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const hindiFont = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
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
    'Authorized multi-brand stockist of TMT steel bars, structural sections, hollow pipes, HR/CR plates, coils, colour roofing sheets, cement, waterproofing & RMC — Pan-India direct warehouse dispatch from Jharsa (Gurugram) & Reliance MET City (Jhajjar).',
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
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased selection:bg-accent selection:text-white">
        <ThemeProvider>
          <QuoteCartProvider>{children}</QuoteCartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

