'use client';

import React from 'react';
import { Reveal } from './MotionPrimitives';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}) {
  return (
    <Reveal
      className={`mb-10 flex flex-col gap-4 ${
        align === 'center'
          ? 'items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'max-w-2xl' : 'max-w-2xl'}>
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
          <span className="h-0.5 w-6 bg-accent" />
          {eyebrow}
        </span>
        <h2 className="mt-2.5 font-display text-3xl font-bold uppercase leading-[1.06] tracking-tight text-ink sm:text-4xl md:text-[2.6rem]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

