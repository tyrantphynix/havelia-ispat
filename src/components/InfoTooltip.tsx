'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Lightbulb } from 'lucide-react';

interface InfoTooltipProps {
  title?: string;
  /** Short intro sentence when not using numbered steps */
  text?: string;
  /** Crisp scannable bullet/step items rendered with orange numbered pills */
  steps?: string[];
  /** Optional punchy highlight note at the bottom */
  tip?: string;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

/**
 * Compact (i) hover/tap info card with scannable numbered steps,
 * subtle orange accent styling, and crisp readability in Light & Dark modes.
 */
export function InfoTooltip({
  title,
  text,
  steps,
  tip,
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
        className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full border border-accent/65 bg-accent/15 text-accent transition hover:bg-accent hover:text-white focus:outline-none focus:ring-2 focus:ring-accent/40"
      >
        <span aria-hidden="true" className="font-sans text-[13px] font-extrabold leading-none">
          i
        </span>
      </button>

      {open && (
        <span
          role="tooltip"
          className={`absolute top-full z-50 mt-2.5 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-accent/30 bg-surface text-left font-sans text-xs font-normal normal-case tracking-normal text-ink shadow-2xl sm:w-80 ${posClass}`}
        >
          {/* Thin top orange accent bar */}
          <span
            className="block h-[3px] w-full bg-gradient-to-r from-[#E8611A] via-[#FF8E47] to-[#FFB07C]"
            aria-hidden="true"
          />
          <span className="block p-4">
            {title && (
              <span className="mb-2.5 block text-[12px] font-extrabold uppercase tracking-[0.08em] text-accent">
                {title}
              </span>
            )}

            {steps && steps.length > 0 ? (
              <span className="block space-y-2">
                {steps.map((step, i) => (
                  <span key={i} className="flex items-start gap-2.5 leading-snug">
                    <span className="mt-[1px] inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span className="text-[12.5px] text-ink/90">{step}</span>
                  </span>
                ))}
              </span>
            ) : (
              text && (
                <span className="block text-[12.5px] leading-relaxed text-ink/90">
                  {text}
                </span>
              )
            )}

            {tip && (
              <span className="mt-3 flex items-start gap-2 rounded-xl border border-accent/25 bg-accent-soft/60 px-3 py-2 text-[11.5px] font-medium leading-snug text-ink/90">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <span>{tip}</span>
              </span>
            )}
          </span>
        </span>
      )}
    </span>
  );
}
