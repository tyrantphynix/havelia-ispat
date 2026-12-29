'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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
 * Compact (i) hover/tap info card with viewport-aware fixed positioning so it
 * never clips off the left or right screen edge on mobile or wrapped layouts.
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
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(
    null
  );
  const wrapRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);

  const updatePosition = useCallback(() => {
    const btn = btnRef.current;
    if (!btn || typeof window === 'undefined') return;
    const rect = btn.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const desiredW = vw < 640 ? Math.min(320, vw - margin * 2) : 320;

    let left: number;
    if (align === 'right') {
      left = rect.right - desiredW;
    } else if (align === 'center') {
      left = rect.left + rect.width / 2 - desiredW / 2;
    } else {
      left = rect.left;
    }
    left = Math.max(margin, Math.min(left, vw - desiredW - margin));

    const estimatedH = tipRef.current?.offsetHeight || 220;
    const spaceBelow = vh - rect.bottom - margin;
    const top =
      spaceBelow < estimatedH && rect.top > estimatedH + margin
        ? Math.max(margin, rect.top - estimatedH - 10)
        : Math.min(vh - margin - 40, rect.bottom + 10);

    setCoords({ top, left, width: desiredW });
  }, [align]);

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open, updatePosition]);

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
    const onReposition = () => updatePosition();
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('touchstart', onOutside);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onReposition);
    window.addEventListener('scroll', onReposition, true);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('touchstart', onOutside);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onReposition);
      window.removeEventListener('scroll', onReposition, true);
    };
  }, [open, updatePosition]);

  return (
    <span
      ref={wrapRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`relative inline-flex items-center align-middle ${className}`}
    >
      <button
        ref={btnRef}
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
          ref={tipRef}
          role="tooltip"
          style={
            coords
              ? {
                  position: 'fixed',
                  top: coords.top,
                  left: coords.left,
                  width: coords.width,
                  zIndex: 80,
                }
              : {
                  position: 'fixed',
                  top: -9999,
                  left: -9999,
                  width: 300,
                  zIndex: 80,
                }
          }
          className="overflow-hidden rounded-2xl border border-accent/30 bg-surface text-left font-sans text-xs font-normal normal-case tracking-normal text-ink shadow-2xl"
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
