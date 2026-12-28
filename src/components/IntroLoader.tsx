'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [isHindi, setIsHindi] = useState(false);

  useEffect(() => {
    try {
      const p = window.location.pathname || '';
      setIsHindi(p === '/hi' || p.indexOf('/hi/') === 0);
    } catch {
      // default EN
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(
      () => {
        setVisible(false);
      },
      prefersReduced ? 350 : 1250
    );

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading Havelia Ispat Trading Private Limited"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090D14] px-6 text-center text-white"
        >
          {/* Subtle warm radial glow behind the logo */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FF7A2F]/18 blur-3xl sm:h-96 sm:w-96"
            aria-hidden="true"
          />

          {/* High-res circular logo with animated ring */}
          <div className="relative flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-white/10 border-t-[#FF7A2F] border-r-[#FF7A2F]/60"
              aria-hidden="true"
            />
            <motion.div
              initial={{ scale: 0.86, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-[136px] w-[136px] items-center justify-center overflow-hidden rounded-full bg-[#090D14] p-1 shadow-[0_0_50px_rgba(255,122,47,0.3)] ring-2 ring-[#FF7A2F]/40 sm:h-[168px] sm:w-[168px]"
            >
              <img
                src="/images/havelia-logo-client.png"
                alt="Havelia Ispat Trading Private Limited logo"
                width={1024}
                height={1024}
                className="h-full w-full rounded-full object-contain"
              />
            </motion.div>
          </div>

          {/* Full Company Name */}
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-7 max-w-2xl"
          >
            <div className="font-display text-2xl font-bold uppercase leading-tight tracking-[0.06em] text-white sm:text-4xl">
              {isHindi
                ? 'हवेलिया इस्पात ट्रेडिंग प्राइवेट लिमिटेड'
                : 'Havelia Ispat Trading Private Limited'}
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#FF9D66] sm:text-sm">
              {isHindi
                ? '1999 से • मजबूत निर्माण। अटूट विश्वास।'
                : 'Since 1999 • Build Strong. Build With Trust.'}
            </p>
          </motion.div>

          {/* Progress bar sweep */}
          <div className="relative mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-white/12 sm:w-56">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full rounded-full bg-gradient-to-r from-[#E8611A] via-[#FF8E47] to-[#FFB07C]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

