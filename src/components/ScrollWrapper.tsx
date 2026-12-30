'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { motionConfig } from '@/lib/motionConfig';

export default function ScrollWrapper() {
  const { isDarkBg } = useActiveSection();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  const size = 48;
  const radius = 22;
  const stroke = 1.75;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setProgress(pct);
      setIsVisible(scrollTop > 400);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const footerEl = document.getElementById('footer');
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        ([entry]) => {
          setIsFooterVisible(entry.isIntersecting);
        },
        { threshold: 0.1 },
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      footerObserver?.disconnect();
    };
  }, []);

  const showButton = isVisible && !isFooterVisible;

  return (
    <AnimatePresence>
      {showButton && (
        <motion.div
          className="fixed bottom-6 right-6 z-50"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: motionConfig.duration.fast, ease: motionConfig.easing }}
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            style={{ width: size, height: size }}
            className={`relative flex items-center justify-center rounded-full border cursor-pointer transition-all duration-200 hover:scale-[1.03] ${
              isDarkBg
                ? 'bg-dark-surface border-dark-border text-white hover:border-accent-blue-dark shadow-[0_6px_20px_rgba(0,0,0,0.3)]'
                : 'bg-surface border-border-light text-foreground hover:border-primary shadow-[0_6px_20px_rgba(21,23,29,0.08)]'
            }`}
          >
            <svg
              width={size}
              height={size}
              className="absolute inset-0 -rotate-90 pointer-events-none"
              aria-hidden="true"
            >
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={isDarkBg ? '#7A99FF' : '#315EFB'}
                strokeWidth={stroke}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-[stroke-dashoffset] duration-150 ease-out"
              />
            </svg>

            <ArrowUp size={18} strokeWidth={2} aria-hidden="true" className="relative z-10" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
