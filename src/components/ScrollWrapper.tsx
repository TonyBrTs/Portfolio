'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { motionConfig } from '@/lib/motionConfig';

export default function ScrollWrapper() {
  const progress = useScrollProgress();
  const prefersReducedMotion = useReducedMotion();
  const [isPastThreshold, setIsPastThreshold] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  const size = 48;
  const radius = 21.5;
  const stroke = 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  useEffect(() => {
    const updateVisibility = () => {
      setIsPastThreshold(window.scrollY > 420);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  useEffect(() => {
    let footerObserver: IntersectionObserver | null = null;
    let observedFooter: HTMLElement | null = null;

    const attachFooterObserver = () => {
      const footerEl = document.getElementById('footer');
      if (!footerEl || footerEl === observedFooter) return;

      footerObserver?.disconnect();
      observedFooter = footerEl;
      footerObserver = new IntersectionObserver(
        ([entry]) => {
          setIsFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.05 },
      );
      footerObserver.observe(footerEl);
    };

    attachFooterObserver();

    const mutationObserver = new MutationObserver(() => {
      attachFooterObserver();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      footerObserver?.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const showButton = isPastThreshold && !isFooterVisible;

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {showButton && (
        <motion.div
          className="fixed bottom-6 right-6 z-40"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: prefersReducedMotion ? 0 : motionConfig.duration.micro,
            ease: motionConfig.easing,
          }}
        >
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            style={{ width: size, height: size }}
            className="cursor-pointer relative flex items-center justify-center rounded-full bg-navy/90 backdrop-blur-md border border-border-subtle hover:border-electric-bright/70 text-soft-white hover:text-white shadow-[0_12px_28px_rgba(3,5,12,0.55)] transition-all duration-200 hover:scale-[1.04]"
          >
            <svg
              width={size}
              height={size}
              className="absolute inset-0 -rotate-90 pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="scrollProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#477BFF" />
                  <stop offset="55%" stopColor="#9565FF" />
                  <stop offset="100%" stopColor="#55E6FF" />
                </linearGradient>
              </defs>
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="rgba(233, 236, 245, 0.08)"
                strokeWidth={stroke}
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="url(#scrollProgressGrad)"
                strokeWidth={stroke}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-[stroke-dashoffset] duration-150 ease-out motion-reduce:transition-none"
              />
            </svg>

            <ArrowUp size={18} strokeWidth={2} aria-hidden="true" className="relative z-10 text-cyan" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
