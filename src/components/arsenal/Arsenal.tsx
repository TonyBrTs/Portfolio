'use client';

import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { ARSENAL_CATEGORIES, type ArsenalAccent, type ArsenalCategory } from '@/data/technologies';
import { motionConfig } from '@/lib/motionConfig';
import { getTechIcon } from '@/utils/techIcons';
import SceneHeader from '@/components/ui/SceneHeader';

const ORBIT_VIEWBOX = 520;
const ORBIT_CENTER = ORBIT_VIEWBOX / 2;
const ORBIT_RADIUS = 174;

const ACCENT_STYLES: Record<
  ArsenalAccent,
  {
    text: string;
    icon: string;
    badgeBg: string;
    dotBg: string;
    borderActive: string;
    glowShadow: string;
    softTint: string;
  }
> = {
  electric: {
    text: 'text-electric-bright',
    icon: 'w-4 h-4 text-electric-bright shrink-0',
    badgeBg: 'bg-electric/15 border-electric/40 text-electric-bright',
    dotBg: 'bg-electric',
    borderActive: 'border-electric/70',
    glowShadow: '0 0 28px rgba(71, 123, 255, 0.28), inset 0 1px 0 rgba(233, 236, 245, 0.16)',
    softTint: 'rgba(71, 123, 255, 0.16)',
  },
  violet: {
    text: 'text-violet',
    icon: 'w-4 h-4 text-violet shrink-0',
    badgeBg: 'bg-violet/15 border-violet/40 text-violet',
    dotBg: 'bg-violet',
    borderActive: 'border-violet/70',
    glowShadow: '0 0 28px rgba(149, 101, 255, 0.28), inset 0 1px 0 rgba(233, 236, 245, 0.16)',
    softTint: 'rgba(149, 101, 255, 0.16)',
  },
  cyan: {
    text: 'text-cyan',
    icon: 'w-4 h-4 text-cyan shrink-0',
    badgeBg: 'bg-cyan/15 border-cyan/40 text-cyan',
    dotBg: 'bg-cyan',
    borderActive: 'border-cyan/70',
    glowShadow: '0 0 28px rgba(85, 230, 255, 0.26), inset 0 1px 0 rgba(233, 236, 245, 0.16)',
    softTint: 'rgba(85, 230, 255, 0.15)',
  },
};

function getOrbitPoint(angleDeg: number, radius = ORBIT_RADIUS) {
  const rad = (angleDeg * Math.PI) / 180;
  const x = Math.round((ORBIT_CENTER + radius * Math.cos(rad)) * 100) / 100;
  const y = Math.round((ORBIT_CENTER + radius * Math.sin(rad)) * 100) / 100;
  return {
    x,
    y,
    leftPct: Math.round((x / ORBIT_VIEWBOX) * 10000) / 100,
    topPct: Math.round((y / ORBIT_VIEWBOX) * 10000) / 100,
  };
}

export default function Arsenal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const desktopNodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileNodeRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeCategory: ArsenalCategory = ARSENAL_CATEGORIES[activeIndex] ?? ARSENAL_CATEGORIES[0];
  const activeStyle = ACCENT_STYLES[activeCategory.accent];
  const totalCategories = ARSENAL_CATEGORIES.length;

  const selectCategory = (index: number, focusTarget?: 'desktop' | 'mobile') => {
    const wrapped = (index + totalCategories) % totalCategories;
    setActiveIndex(wrapped);
    if (focusTarget === 'desktop') {
      desktopNodeRefs.current[wrapped]?.focus();
    } else if (focusTarget === 'mobile') {
      mobileNodeRefs.current[wrapped]?.focus();
    }
  };

  const handleNodeKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    variant: 'desktop' | 'mobile'
  ) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectCategory(index + 1, variant);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectCategory(index - 1, variant);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectCategory(0, variant);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectCategory(totalCategories - 1, variant);
    }
  };

  return (
    <section
      id="arsenal"
      aria-label="Engineering Arsenal"
      className="relative py-24 sm:py-32 lg:py-40 overflow-x-clip"
    >
      {/* Subtle architectural divider hairline */}
      <div
        aria-hidden="true"
        className="section-container mb-20 sm:mb-24"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
      </div>

      <div className="section-container relative z-10">
        <SceneHeader
          code="03"
          label="Engineering Arsenal"
          title="TECHNICAL ECOSYSTEM."
          description="Core technologies and engineering practices organized across full-stack interfaces, resilient backend services, relational and cloud data systems, quality verification, and delivery tooling."
          accent="electric"
          className="mb-14 lg:mb-20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-12 items-center">
          {/* LEFT: Interactive Orbital Nucleus (sm+) & Compact Mobile Selector (< 640px) */}
          <motion.div
            initial={motionConfig.reveal.initial}
            whileInView={motionConfig.reveal.whileInView}
            viewport={motionConfig.viewport}
            transition={{ duration: motionConfig.duration.reveal, ease: motionConfig.easing }}
            className="w-full"
          >
            {/* Mobile Compact Control & Nucleus Readout (< 640px) */}
            <div className="sm:hidden space-y-5">
              <div
                role="group"
                aria-label="Engineering stack layers"
                className="flex flex-wrap gap-2"
              >
                {ARSENAL_CATEGORIES.map((category, idx) => {
                  const isActive = idx === activeIndex;
                  const style = ACCENT_STYLES[category.accent];
                  return (
                    <button
                      key={category.id}
                      ref={(el) => {
                        mobileNodeRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => selectCategory(idx)}
                      onKeyDown={(e) => handleNodeKeyDown(e, idx, 'mobile')}
                      style={
                        isActive
                          ? {
                              borderColor: `${category.accentHex}b3`,
                              boxShadow: style.glowShadow,
                            }
                          : undefined
                      }
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border transition-all duration-200 flex items-center gap-2 text-left cursor-pointer ${
                        isActive
                          ? 'bg-elevated text-soft-white'
                          : 'bg-navy/85 border-border-subtle text-muted-slate hover:text-soft-white hover:border-soft-white/25'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: isActive ? category.accentHex : 'rgba(137, 146, 168, 0.45)',
                        }}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-gray">
                        {category.code}
                      </span>
                      <span className="text-sm font-medium">{category.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Compact Mobile Nucleus Telemetry Strip */}
              <div className="surface-smoked-glass rounded-2xl p-4 relative overflow-hidden">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 6"
                  preserveAspectRatio="none"
                  className="absolute top-0 left-0 w-full h-1.5"
                >
                  <line
                    x1="0"
                    y1="3"
                    x2="320"
                    y2="3"
                    stroke="rgba(152, 162, 186, 0.16)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="0"
                    y1="3"
                    x2="320"
                    y2="3"
                    stroke={activeCategory.accentHex}
                    strokeWidth="2"
                    strokeDasharray="18 46"
                    strokeLinecap="round"
                    className="animate-data-flow"
                  />
                </svg>

                <div className="flex items-center gap-4 pt-1">
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 48 48"
                      className="w-12 h-12 animate-slow-orbit"
                    >
                      <circle
                        cx="24"
                        cy="24"
                        r="21"
                        fill="none"
                        stroke="rgba(233, 236, 245, 0.16)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="16"
                        fill="none"
                        stroke={activeCategory.accentHex}
                        strokeWidth="1.5"
                        strokeDasharray="24 76"
                        strokeLinecap="round"
                      />
                    </svg>
                    <Layers
                      aria-hidden="true"
                      className="w-4 h-4 absolute"
                      style={{ color: activeCategory.accentHex }}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`type-meta font-medium ${activeStyle.text}`}>
                        {activeCategory.code}
                      </span>
                      <span className="text-border-subtle" aria-hidden="true">
                        /
                      </span>
                      <span className="type-meta text-muted-gray">
                        {activeCategory.technologies.length} Tools
                      </span>
                    </div>
                    <p className="font-heading text-base font-semibold text-soft-white truncate mt-0.5">
                      {activeCategory.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tablet & Desktop Interactive Orbital Nucleus (>= 640px) */}
            <div className="hidden sm:block relative w-full max-w-[520px] aspect-square mx-auto select-none">
              {/* Ambient radial energy glow behind nucleus */}
              <div
                aria-hidden="true"
                className="absolute inset-[18%] rounded-full blur-3xl pointer-events-none transition-colors duration-500"
                style={{
                  background: `radial-gradient(circle, ${activeStyle.softTint} 0%, rgba(7, 9, 18, 0) 70%)`,
                }}
              />

              {/* Precision Orbital SVG Blueprint & Conduit Beams */}
              <svg
                aria-hidden="true"
                viewBox={`0 0 ${ORBIT_VIEWBOX} ${ORBIT_VIEWBOX}`}
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <radialGradient id="nucleusBackdrop" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={activeCategory.accentHex} stopOpacity="0.16" />
                    <stop offset="65%" stopColor="#10182b" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#070912" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle radial field */}
                <circle
                  cx={ORBIT_CENTER}
                  cy={ORBIT_CENTER}
                  r={ORBIT_RADIUS + 46}
                  fill="url(#nucleusBackdrop)"
                />

                {/* Outer architectural compass ring */}
                <circle
                  cx={ORBIT_CENTER}
                  cy={ORBIT_CENTER}
                  r={ORBIT_RADIUS + 44}
                  fill="none"
                  stroke="rgba(152, 162, 186, 0.1)"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />

                {/* Main orbital track */}
                <circle
                  cx={ORBIT_CENTER}
                  cy={ORBIT_CENTER}
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke="rgba(152, 162, 186, 0.18)"
                  strokeWidth="1"
                />

                {/* Active orbital arc accent */}
                <circle
                  cx={ORBIT_CENTER}
                  cy={ORBIT_CENTER}
                  r={ORBIT_RADIUS}
                  fill="none"
                  stroke={activeCategory.accentHex}
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                  strokeDasharray="48 960"
                  className="animate-slow-orbit"
                  style={{ transformOrigin: `${ORBIT_CENTER}px ${ORBIT_CENTER}px` }}
                />

                {/* Inner telemetry calibration ring */}
                <circle
                  cx={ORBIT_CENTER}
                  cy={ORBIT_CENTER}
                  r={118}
                  fill="none"
                  stroke="rgba(233, 236, 245, 0.08)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Subtle cardinal axis ticks */}
                {[0, 90, 180, 270].map((deg) => {
                  const p1 = getOrbitPoint(deg, ORBIT_RADIUS + 36);
                  const p2 = getOrbitPoint(deg, ORBIT_RADIUS + 50);
                  return (
                    <line
                      key={deg}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke="rgba(152, 162, 186, 0.22)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Conduit lines connecting center nucleus to all 5 orbital nodes */}
                {ARSENAL_CATEGORIES.map((category, idx) => {
                  const point = getOrbitPoint(category.orbitAngle);
                  const isActive = idx === activeIndex;

                  return (
                    <g key={category.id}>
                      {/* Base structural conduit */}
                      <line
                        x1={ORBIT_CENTER}
                        y1={ORBIT_CENTER}
                        x2={point.x}
                        y2={point.y}
                        stroke={isActive ? category.accentHex : 'rgba(152, 162, 186, 0.2)'}
                        strokeOpacity={isActive ? 0.36 : 1}
                        strokeWidth={isActive ? 2 : 1}
                      />

                      {/* Animated data-flow beam on active conduit */}
                      {isActive && (
                        <>
                          <line
                            x1={ORBIT_CENTER}
                            y1={ORBIT_CENTER}
                            x2={point.x}
                            y2={point.y}
                            stroke={category.accentHex}
                            strokeWidth="2.5"
                            strokeDasharray="14 50"
                            strokeLinecap="round"
                            className="animate-data-flow"
                          />

                          {/* Subtle pulsing orbital ring around active node anchor */}
                          <motion.circle
                            key={`pulse-${category.id}`}
                            cx={point.x}
                            cy={point.y}
                            r={34}
                            fill="none"
                            stroke={category.accentHex}
                            strokeWidth="1.25"
                            className="motion-reduce:hidden"
                            initial={{ r: 28, opacity: 0.55 }}
                            animate={{ r: 46, opacity: 0 }}
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: 'easeOut',
                            }}
                          />
                        </>
                      )}

                      {/* Conduit anchor junction dot */}
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={isActive ? 4.5 : 3}
                        fill={isActive ? category.accentHex : '#242c42'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Center Rotating Titanium / Glass Geometric Nucleus */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 flex items-center justify-center"
              >
                {/* Rotating geometric outer bezel */}
                <svg
                  viewBox="0 0 180 180"
                  className="absolute inset-0 w-full h-full animate-slow-orbit"
                >
                  <circle
                    cx="90"
                    cy="90"
                    r="84"
                    fill="none"
                    stroke="rgba(233, 236, 245, 0.14)"
                    strokeWidth="1"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="76"
                    fill="none"
                    stroke={activeCategory.accentHex}
                    strokeWidth="1.75"
                    strokeDasharray="52 180 28 220"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Counter-rotating inner precision ring */}
                <svg
                  viewBox="0 0 180 180"
                  className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] animate-slow-orbit-reverse"
                >
                  <polygon
                    points="90,18 148,54 148,126 90,162 32,126 32,54"
                    fill="none"
                    stroke="rgba(233, 236, 245, 0.12)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Core smoked-glass telemetry disc */}
                <div
                  className="relative w-[118px] h-[118px] rounded-full surface-smoked-glass flex flex-col items-center justify-center text-center px-2 transition-colors duration-300"
                  style={{
                    borderColor: `${activeCategory.accentHex}55`,
                    boxShadow: `inset 0 1px 0 rgba(233, 236, 245, 0.12), 0 0 34px ${activeStyle.softTint}`,
                  }}
                >
                  <span
                    className={`type-meta text-[10px] font-medium ${activeStyle.text}`}
                  >
                    {activeCategory.code}
                  </span>
                  <span className="font-heading text-sm font-semibold text-soft-white mt-0.5 leading-tight">
                    {activeCategory.shortLabel}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-gray mt-1">
                    {activeCategory.technologies.length} tools
                  </span>
                </div>
              </div>

              {/* 5 Interactive Orbital Node Buttons */}
              <div role="group" aria-label="Engineering stack categories">
                {ARSENAL_CATEGORIES.map((category, idx) => {
                  const point = getOrbitPoint(category.orbitAngle);
                  const isActive = idx === activeIndex;
                  const style = ACCENT_STYLES[category.accent];

                  return (
                    <button
                      key={category.id}
                      ref={(el) => {
                        desktopNodeRefs.current[idx] = el;
                      }}
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`${category.label} (${category.code})`}
                      onClick={() => selectCategory(idx)}
                      onKeyDown={(e) => handleNodeKeyDown(e, idx, 'desktop')}
                      style={{
                        left: `${point.leftPct}%`,
                        top: `${point.topPct}%`,
                        ...(isActive
                          ? {
                              borderColor: `${category.accentHex}cc`,
                              boxShadow: style.glowShadow,
                            }
                          : {}),
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 min-h-[48px] min-w-[112px] px-3.5 py-2 rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex items-center gap-2.5 text-left ${
                        isActive
                          ? 'bg-elevated/95 text-soft-white scale-[1.04] z-20'
                          : 'bg-navy/90 border-border-subtle text-muted-slate hover:text-soft-white hover:border-soft-white/30 hover:bg-surface/95 z-10'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-300"
                        style={{
                          backgroundColor: isActive
                            ? category.accentHex
                            : 'rgba(137, 146, 168, 0.45)',
                          boxShadow: isActive ? `0 0 10px ${category.accentHex}` : 'none',
                        }}
                      />
                      <span className="flex flex-col leading-none">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider mb-1 ${
                            isActive ? style.text : 'text-muted-gray'
                          }`}
                        >
                          {category.code}
                        </span>
                        <span className="font-heading text-sm font-semibold tracking-tight whitespace-nowrap">
                          {category.shortLabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Active Category Laboratory Readout */}
          <motion.div
            initial={motionConfig.reveal.initial}
            whileInView={motionConfig.reveal.whileInView}
            viewport={motionConfig.viewport}
            transition={{
              duration: motionConfig.duration.reveal,
              delay: 0.08,
              ease: motionConfig.easing,
            }}
            className="surface-titanium rounded-[24px] p-6 sm:p-8 lg:p-9 relative overflow-hidden"
          >
            {/* Accent top rim hairline */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] transition-colors duration-300"
              style={{
                background: `linear-gradient(90deg, transparent, ${activeCategory.accentHex}, transparent)`,
              }}
            />

            {/* Soft corner glow */}
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none transition-colors duration-500"
              style={{ backgroundColor: activeStyle.softTint }}
            />

            {/* Laboratory Status Strip */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-border-subtle">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: activeCategory.accentHex }}
                />
                <span className={`type-meta font-medium ${activeStyle.text}`}>
                  {activeCategory.code}
                </span>
                <span className="type-meta text-muted-gray">Layer Readout</span>
              </div>

              <span className="type-meta text-muted-gray">
                0{activeIndex + 1} / 0{totalCategories}
              </span>
            </div>

            {/* Animated Category Content */}
            <div aria-live="polite" className="relative min-h-[340px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : motionConfig.duration.hover,
                    ease: motionConfig.easing,
                  }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-soft-white mb-3">
                      {activeCategory.label}
                    </h3>
                    <p className="type-body text-muted-slate">{activeCategory.summary}</p>
                  </div>

                  {/* Verified Applied Context Block */}
                  <div
                    className="rounded-2xl bg-midnight/65 border border-border-subtle/90 p-4 sm:p-5"
                    style={{
                      borderLeftWidth: '3px',
                      borderLeftColor: activeCategory.accentHex,
                    }}
                  >
                    <p className={`type-meta mb-1.5 ${activeStyle.text}`}>Applied Engineering Context</p>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-soft-white/90">
                      {activeCategory.focusDetail}
                    </p>
                  </div>

                  {/* Verified Technology Chip Grid */}
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <p className="type-meta text-muted-gray">Verified Stack</p>
                      <span className="type-meta text-muted-gray">
                        {activeCategory.technologies.length} Technologies
                      </span>
                    </div>

                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {activeCategory.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="group flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-navy/85 border border-border-subtle/90 hover:border-soft-white/25 hover:bg-elevated/90 transition-colors duration-200"
                        >
                          {getTechIcon(tech, activeStyle.icon)}
                          <span className="text-sm font-medium text-soft-white leading-snug truncate">
                            {tech}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Layer Step Navigation Footer */}
              <div className="mt-8 pt-5 border-t border-border-subtle flex items-center justify-between gap-4">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-gray">
                  Select a node or cycle layers
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectCategory(activeIndex - 1)}
                    aria-label="Previous stack layer"
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-navy/90 border border-border-subtle text-muted-slate hover:text-soft-white hover:border-soft-white/30 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectCategory(activeIndex + 1)}
                    aria-label="Next stack layer"
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-navy/90 border border-border-subtle text-muted-slate hover:text-soft-white hover:border-soft-white/30 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
