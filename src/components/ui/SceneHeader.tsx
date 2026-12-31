'use client';

import { motion } from 'framer-motion';
import { motionConfig } from '@/lib/motionConfig';

interface SceneHeaderProps {
  code: string;
  label: string;
  title: string;
  description?: string;
  accent?: 'electric' | 'violet' | 'cyan';
  align?: 'left' | 'center';
  className?: string;
}

const ACCENT_CLASSES = {
  electric: 'text-electric-bright',
  violet: 'text-violet',
  cyan: 'text-cyan',
} as const;

const RULE_CLASSES = {
  electric: 'bg-electric',
  violet: 'bg-violet',
  cyan: 'bg-cyan',
} as const;

export default function SceneHeader({
  code,
  label,
  title,
  description,
  accent = 'electric',
  align = 'left',
  className = '',
}: SceneHeaderProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={motionConfig.reveal.initial}
      whileInView={motionConfig.reveal.whileInView}
      viewport={motionConfig.viewport}
      transition={{ duration: motionConfig.duration.reveal, ease: motionConfig.easing }}
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 mb-5 ${isCentered ? 'justify-center' : ''}`}
      >
        <span className={`type-meta font-medium ${ACCENT_CLASSES[accent]}`}>{code}</span>
        <span
          aria-hidden="true"
          className={`h-px w-8 opacity-65 ${RULE_CLASSES[accent]}`}
        />
        <span className="type-meta text-muted-gray">{label}</span>
      </div>

      <h2 className="type-section text-soft-white mb-5">{title}</h2>

      {description && (
        <p
          className={`type-body text-muted-slate ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
