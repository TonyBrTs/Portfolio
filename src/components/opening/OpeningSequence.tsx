'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { motionConfig } from '@/lib/motionConfig';

const SESSION_KEY = 'ab_portfolio_intro_seen_v1';

export default function OpeningSequence() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage read errors
    }

    const frame = window.requestAnimationFrame(() => setVisible(true));
    const timer = window.setTimeout(() => {
      dismiss();
    }, 2450);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [dismiss, prefersReducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismiss, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Anthony Barrantes introduction sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: motionConfig.easing } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-midnight text-soft-white overflow-hidden"
        >
          {/* Localized deep atmospheric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(71,123,255,0.18) 0%, rgba(149,101,255,0.09) 34%, rgba(7,9,18,0) 68%)',
            }}
          />

          {/* Sweeping electric-blue light beam */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '-110%', opacity: 0 }}
            animate={{ x: '115%', opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.4, delay: 0.35, ease: motionConfig.easingCinematic }}
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(71,123,255,0.2) 48%, rgba(85,230,255,0.28) 54%, transparent 100%)',
            }}
          />

          {/* ArtCraft EffectCraft 60fps machined vector emblem */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.85, ease: motionConfig.easingCinematic }}
            className="relative mb-9 flex h-44 w-44 items-center justify-center"
          >
            <video
              src="/assets/videos/tech-ecosystem.webm"
              poster="/assets/images/tech-ecosystem-poster.png"
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-contain select-none"
            />
          </motion.div>

          {/* Identity Reveal */}
          <div className="relative z-10 text-center px-6">
            <motion.p
              initial={{ opacity: 0, y: 14, letterSpacing: '0.32em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.2em' }}
              transition={{ duration: 0.72, delay: 0.45, ease: motionConfig.easing }}
              className="font-display text-2xl sm:text-4xl font-semibold tracking-[0.2em] text-soft-white uppercase"
            >
              ANTHONY BARRANTES
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.85, ease: motionConfig.easing }}
              className="mx-auto my-4 h-px w-40 origin-center"
              style={{
                background: 'linear-gradient(90deg, transparent, #477BFF, #55E6FF, transparent)',
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0, ease: motionConfig.easing }}
              className="type-meta text-cyan"
            >
              SOFTWARE ENGINEER
            </motion.p>
          </div>

          {/* Skip control */}
          <button
            type="button"
            onClick={dismiss}
            className="cursor-pointer absolute bottom-8 right-8 px-4 py-2.5 min-h-[44px] rounded-full border border-border-subtle bg-navy/80 text-muted-slate hover:text-soft-white hover:border-electric transition-colors type-meta"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
