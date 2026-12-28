'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';

interface InfoTooltipProps {
  title?: string;
  text: string;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

/**
 * Compact (!) hover/tap info button that explains features cleanly
 * without cluttering forms, calculators, or catalog headers.
 */
export function InfoTooltip({
  title,
  text,
  align = 'left',
  className = '',
}: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const posClass =
    align === 'right'
      ? 'right-0'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'left-0';

  return (
    <span
      ref={wrapRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`relative inline-flex items-center align-middle ${className}`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={title || 'How to use this'}
        aria-expanded={open}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-accent/45 bg-accent-soft text-accent transition hover:bg-accent hover:text-white focus:outline-none focus:ring-2 focus:ring-accent/40"
      >
        <Info className="h-3 w-3 stroke-[2.5]" />
      </button>

      {open && (
        <span
          role="tooltip"
          className={`absolute top-full z-50 mt-2 w-64 rounded-xl border border-line bg-surface p-3 text-left font-sans text-xs font-normal normal-case leading-relaxed tracking-normal text-ink shadow-xl sm:w-72 ${posClass}`}
        >
          {title && (
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-accent">
              {title}
            </span>
          )}
          <span className="text-muted">{text}</span>
        </span>
      )}
    </span>
  );
}

