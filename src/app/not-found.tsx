import Link from 'next/link';
import { LogoMark } from '@/components/LogoMark';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 text-center text-ink">
      <LogoMark className="h-12 w-12" />
      <div className="mt-5 font-display text-6xl font-bold text-accent">404</div>
      <h1 className="mt-2 font-display text-3xl font-bold uppercase">
        Page Not Found / पृष्ठ उपलब्ध नहीं है
      </h1>
      <div className="mt-6 flex gap-3">
        <Link
          href="/en/"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover"
        >
          Go Home (EN)
        </Link>
        <Link
          href="/hi/"
          className="rounded-lg border border-line bg-surface px-5 py-2.5 font-hindi text-sm font-bold text-ink hover:border-accent"
        >
          होम (हि)
        </Link>
      </div>
    </main>
  );
}

