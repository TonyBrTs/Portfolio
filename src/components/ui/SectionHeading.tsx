'use client';

import { motion } from 'framer-motion';
import { motionConfig } from '@/lib/motionConfig';

type HeadingAccent = 'blue' | 'violet' | 'cyan';

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  accent?: HeadingAccent;
  className?: string;
}

const EYEBROW_ACCENT_CLASSES: Record<HeadingAccent, { light: string; dark: string; dot: string }> = {
  blue: {
    light: 'text-primary',
    dark: 'text-accent-blue-dark',
    dot: 'bg-primary',
  },
  violet: {
    light: 'text-violet',
    dark: 'text-accent-violet-dark',
    dot: 'bg-violet',
  },
  cyan: {
    light: 'text-cyan',
    dark: 'text-accent-cyan-dark',
    dot: 'bg-cyan',
  },
};

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  dark = false,
  accent = 'blue',
  className = '',
}: SectionHeadingProps) {
  const palette = EYEBROW_ACCENT_CLASSES[accent];

  return (
    <motion.div
      initial={motionConfig.reveal.initial}
      whileInView={motionConfig.reveal.whileInView}
      viewport={motionConfig.viewport}
      transition={{ duration: motionConfig.duration.slow, ease: motionConfig.easing }}
      className={className}
    >
      <p
        className={`inline-flex items-center gap-2.5 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] mb-4 ${
          dark ? palette.dark : palette.light
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${palette.dot}`} aria-hidden="true" />
        <span>
          {number} / {eyebrow}
        </span>
      </p>
      <h2
        className={`text-[36px] sm:text-[44px] lg:text-[60px] font-semibold tracking-[-0.05em] leading-[1.04] ${
          dark ? 'text-white' : 'text-foreground'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[16px] lg:text-[18px] leading-[1.65] max-w-2xl ${
            dark ? 'text-dark-muted' : 'text-muted'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
