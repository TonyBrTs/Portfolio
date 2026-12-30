import React from 'react';

export type BadgeAccent = 'blue' | 'violet' | 'cyan' | 'coral' | 'lime';

interface TechnologyBadgeProps {
  name: string;
  icon?: React.ReactNode;
  dark?: boolean;
  accent?: BadgeAccent;
}

const DARK_HOVER_CLASSES: Record<BadgeAccent, string> = {
  blue: 'hover:border-accent-blue-dark/60',
  violet: 'hover:border-accent-violet-dark/60',
  cyan: 'hover:border-accent-cyan-dark/60',
  coral: 'hover:border-coral/60',
  lime: 'hover:border-lime/60',
};

const LIGHT_ACCENT_CLASSES: Record<BadgeAccent, string> = {
  blue: 'bg-primary-soft/70 border-primary/15 text-foreground',
  violet: 'bg-violet-soft/80 border-violet/15 text-foreground',
  cyan: 'bg-cyan-soft/80 border-cyan/20 text-foreground',
  coral: 'bg-coral-soft/80 border-coral/20 text-foreground',
  lime: 'bg-lime-soft/80 border-lime/30 text-foreground',
};

export default function TechnologyBadge({
  name,
  icon,
  dark = false,
  accent = 'blue',
}: TechnologyBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-1.5 rounded-full border transition-colors duration-200 ${
        dark
          ? `bg-dark/80 border-dark-border text-[#E6E9F2] ${DARK_HOVER_CLASSES[accent]}`
          : LIGHT_ACCENT_CLASSES[accent]
      }`}
    >
      {icon}
      <span>{name}</span>
    </span>
  );
}
