'use client';

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Layers,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import SceneHeader from '@/components/ui/SceneHeader';
import { PHILOSOPHY_STAGES, type PhilosophyStage } from '@/data/philosophy';
import { motionConfig } from '@/lib/motionConfig';

const STAGE_ACCENTS: Record<
  PhilosophyStage['accent'],
  {
    text: string;
    border: string;
    bgSoft: string;
    ring: string;
    glow: string;
    dot: string;
    topLine: string;
  }
> = {
  electric: {
    text: 'text-electric-bright',
    border: 'border-electric',
    bgSoft: 'bg-electric/15',
    ring: 'shadow-[0_0_28px_rgba(71,123,255,0.45)]',
    glow: 'rgba(71, 123, 255, 0.28)',
    dot: 'bg-electric-bright',
    topLine: 'from-electric via-electric-bright to-transparent',
  },
  violet: {
    text: 'text-[#c2a4ff]',
    border: 'border-violet',
    bgSoft: 'bg-violet/15',
    ring: 'shadow-[0_0_28px_rgba(149,101,255,0.45)]',
    glow: 'rgba(149, 101, 255, 0.28)',
    dot: 'bg-[#c2a4ff]',
    topLine: 'from-violet via-[#b28dff] to-transparent',
  },
  cyan: {
    text: 'text-cyan',
    border: 'border-cyan',
    bgSoft: 'bg-cyan/15',
    ring: 'shadow-[0_0_28px_rgba(85,230,255,0.42)]',
    glow: 'rgba(85, 230, 255, 0.26)',
    dot: 'bg-cyan',
    topLine: 'from-cyan via-electric-bright to-transparent',
  },
};

function StageGlyph({ id, size = 20 }: { id: string; size?: number }) {
  switch (id) {
    case 'discover':
      return <Compass size={size} aria-hidden="true" />;
    case 'architect':
      return <Layers size={size} aria-hidden="true" />;
    case 'build':
      return <Cpu size={size} aria-hidden="true" />;
    case 'test':
      return <ShieldCheck size={size} aria-hidden="true" />;
    case 'deploy':
    default:
      return <Rocket size={size} aria-hidden="true" />;
  }
}

export default function Philosophy() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const pipelineRef = useRef<HTMLDivElement>(null);
  const desktopButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isPipelineInView = useInView(pipelineRef, {
    once: true,
    amount: 0.2,
  });

  const activeStage = PHILOSOPHY_STAGES[activeIndex];
  const activeAccent = STAGE_ACCENTS[activeStage.accent];
  const totalStages = PHILOSOPHY_STAGES.length;
  const progressRatio = totalStages > 1 ? activeIndex / (totalStages - 1) : 0;

  const focusStageButton = (
    nextIndex: number,
    refs: React.MutableRefObject<Array<HTMLButtonElement | null>>,
  ) => {
    setActiveIndex(nextIndex);
    refs.current[nextIndex]?.focus();
  };

  const handleStageKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: React.MutableRefObject<Array<HTMLButtonElement | null>>,
  ) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      focusStageButton((index + 1) % totalStages, refs);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      focusStageButton((index - 1 + totalStages) % totalStages, refs);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusStageButton(0, refs);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusStageButton(totalStages - 1, refs);
    }
  };

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev - 1 + totalStages) % totalStages);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalStages);
  };

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative w-full bg-midnight text-soft-white py-24 md:py-32 lg:py-36 border-t border-border-subtle/70 overflow-hidden"
    >
      {/* Localized Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full blur-3xl"
        style={{
          opacity: 0.14,
          background: 'radial-gradient(circle, #55E6FF 0%, #477BFF 45%, transparent 74%)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Scene Header */}
        <div id="philosophy-heading">
          <SceneHeader
            code="05"
            label="Engineering Philosophy"
            title="HOW SYSTEMS TAKE SHAPE."
            description="A five-stage technical workflow connecting domain understanding, modular architecture, disciplined implementation, automated verification, and reliable production delivery."
            accent="cyan"
            className="mb-14 md:mb-20"
          />
        </div>

        {/* Interactive Pipeline Wrapper */}
        <div ref={pipelineRef}>
          {/* DESKTOP: Horizontal Interconnected Node Pipeline */}
          <div className="hidden lg:block relative mb-10">
            {/* Interconnected SVG Conduit Layer aligned to the vertical center of the 76px node medallions */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[38px] left-[10%] right-[10%] h-[20px] -translate-y-1/2"
            >
              <svg
                viewBox="0 0 1000 20"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="philosophy-conduit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#477BFF" />
                    <stop offset="50%" stopColor="#9565FF" />
                    <stop offset="100%" stopColor="#55E6FF" />
                  </linearGradient>
                </defs>

                {/* Base Structural Conduit Rail */}
                <line
                  x1="0"
                  y1="10"
                  x2="1000"
                  y2="10"
                  stroke="#242C42"
                  strokeWidth="1.5"
                />

                {/* Calibration Micro-Ticks along the Conduit */}
                {[125, 375, 625, 875].map((xPos) => (
                  <line
                    key={xPos}
                    x1={xPos}
                    y1="5"
                    x2={xPos}
                    y2="15"
                    stroke="rgba(152, 162, 186, 0.35)"
                    strokeWidth="1"
                  />
                ))}

                {/* Active Progressive Conduit Highlight */}
                <motion.line
                  x1="0"
                  y1="10"
                  x2="1000"
                  y2="10"
                  stroke="url(#philosophy-conduit-grad)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{
                    pathLength: isPipelineInView ? Math.max(progressRatio, 0.04) : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    ease: motionConfig.easing,
                  }}
                />

                {/* Animated Data-Flow Pulse Stream */}
                <line
                  x1="0"
                  y1="10"
                  x2="1000"
                  y2="10"
                  stroke="#55E6FF"
                  strokeOpacity={isPipelineInView ? 0.55 : 0}
                  strokeWidth="1.75"
                  strokeDasharray="12 52"
                  className="animate-data-flow"
                />
              </svg>
            </div>

            {/* 5 Interactive Stage Nodes */}
            <div
              role="tablist"
              aria-label="Five stages of Anthony Barrantes's engineering workflow"
              className="grid grid-cols-5 gap-4 relative z-10"
            >
              {PHILOSOPHY_STAGES.map((stage, index) => {
                const accent = STAGE_ACCENTS[stage.accent];
                const isActive = index === activeIndex;
                const isPassed = index < activeIndex;

                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={isPipelineInView ? { opacity: 1, y: 0 } : undefined}
                    transition={{
                      duration: motionConfig.duration.reveal,
                      delay: index * 0.09,
                      ease: motionConfig.easing,
                    }}
                    className="flex flex-col items-center"
                  >
                    <button
                      ref={(el) => {
                        desktopButtonRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`philosophy-tab-${stage.id}`}
                      aria-selected={isActive}
                      aria-controls="philosophy-inspector"
                      onClick={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onKeyDown={(e) => handleStageKeyDown(e, index, desktopButtonRefs)}
                      className="cursor-pointer group w-full flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-cyan rounded-[18px] pb-3 transition-colors"
                    >
                      {/* Precision Geometric Node Medallion */}
                      <div className="relative h-[76px] w-[76px] flex items-center justify-center mb-5">
                        {/* Outer Orbital Ring when Active */}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-0 rounded-full border border-dashed transition-opacity duration-300 ${
                            isActive
                              ? `${accent.border} opacity-60 animate-slow-orbit`
                              : 'border-border-subtle opacity-0 group-hover:opacity-45'
                          }`}
                        />

                        {/* Inner Machined Geometric Node */}
                        <span
                          className={`relative h-[58px] w-[58px] rounded-[16px] rotate-45 border flex items-center justify-center transition-all duration-300 ${
                            isActive
                              ? `bg-navy ${accent.border} ${accent.ring}`
                              : isPassed
                                ? 'bg-navy border-electric/45'
                                : 'bg-midnight border-border-subtle group-hover:border-[rgba(233,236,245,0.3)] group-hover:bg-navy/90'
                          }`}
                        >
                          <span
                            className={`-rotate-45 transition-colors duration-200 ${
                              isActive
                                ? accent.text
                                : isPassed
                                  ? 'text-soft-white'
                                  : 'text-muted-slate group-hover:text-soft-white'
                            }`}
                          >
                            <StageGlyph id={stage.id} size={20} />
                          </span>
                        </span>
                      </div>

                      {/* Stage Step & Title */}
                      <span
                        className={`font-mono text-[11px] tracking-[0.16em] uppercase mb-1.5 transition-colors ${
                          isActive ? accent.text : 'text-muted-gray'
                        }`}
                      >
                        STAGE {stage.step}
                      </span>

                      <span
                        className={`font-heading text-base font-semibold tracking-[0.04em] mb-1.5 transition-colors ${
                          isActive
                            ? 'text-soft-white'
                            : 'text-soft-white/80 group-hover:text-soft-white'
                        }`}
                      >
                        {stage.title}
                      </span>

                      <span className="text-[13px] leading-snug text-muted-slate max-w-[190px]">
                        {stage.summary}
                      </span>

                      {/* Active Pointer Connector */}
                      <span
                        aria-hidden="true"
                        className={`mt-4 h-[2px] w-10 rounded-full transition-all duration-300 ${
                          isActive ? `${accent.dot} opacity-100 scale-x-100` : 'opacity-0 scale-x-50'
                        }`}
                      />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* MOBILE & TABLET: Clean Vertical Architectural Spine */}
          <div className="lg:hidden relative mb-8 pl-12 sm:pl-14">
            {/* Vertical SVG Conduit Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[18px] sm:left-[22px] top-6 bottom-6 w-[4px]"
            >
              <svg
                viewBox="0 0 4 400"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="philosophy-spine-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#477BFF" />
                    <stop offset="50%" stopColor="#9565FF" />
                    <stop offset="100%" stopColor="#55E6FF" />
                  </linearGradient>
                </defs>
                <line x1="2" y1="0" x2="2" y2="400" stroke="#242C42" strokeWidth="1.5" />
                <motion.line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2="400"
                  stroke="url(#philosophy-spine-grad)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{
                    pathLength: isPipelineInView ? Math.max(progressRatio, 0.08) : 0,
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    ease: motionConfig.easing,
                  }}
                />
                <line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2="400"
                  stroke="#55E6FF"
                  strokeOpacity={isPipelineInView ? 0.55 : 0}
                  strokeWidth="1.5"
                  strokeDasharray="10 54"
                  className="animate-data-flow"
                />
              </svg>
            </div>

            <div
              role="tablist"
              aria-label="Engineering workflow stages"
              aria-orientation="vertical"
              className="space-y-3"
            >
              {PHILOSOPHY_STAGES.map((stage, index) => {
                const accent = STAGE_ACCENTS[stage.accent];
                const isActive = index === activeIndex;
                const isPassed = index < activeIndex;

                return (
                  <div key={stage.id} className="relative">
                    {/* Geometric Node Anchor on the Spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-12 sm:-left-14 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-[11px] border flex items-center justify-center transition-all duration-200 ${
                        isActive
                          ? `bg-navy ${accent.border} ${accent.text} ${accent.ring}`
                          : isPassed
                            ? 'bg-navy border-electric/45 text-soft-white'
                            : 'bg-midnight border-border-subtle text-muted-slate'
                      }`}
                    >
                      <StageGlyph id={stage.id} size={16} />
                    </span>

                    <button
                      ref={(el) => {
                        mobileButtonRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`philosophy-mobile-tab-${stage.id}`}
                      aria-selected={isActive}
                      aria-controls="philosophy-inspector"
                      onClick={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onKeyDown={(e) => handleStageKeyDown(e, index, mobileButtonRefs)}
                      className={`cursor-pointer w-full min-h-[56px] text-left rounded-[16px] border px-4 py-3.5 transition-all duration-200 flex items-center justify-between gap-3 ${
                        isActive
                          ? `bg-navy ${accent.border}`
                          : 'bg-navy/55 border-border-subtle hover:border-[rgba(233,236,245,0.22)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-0.5">
                          <span
                            className={`font-mono text-[11px] tracking-[0.14em] uppercase ${
                              isActive ? accent.text : 'text-muted-gray'
                            }`}
                          >
                            {stage.step}
                          </span>
                          <span className="font-heading text-[15px] font-semibold tracking-[0.04em] text-soft-white">
                            {stage.title}
                          </span>
                        </div>
                        <p className="text-[13px] text-muted-slate leading-snug">
                          {stage.summary}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 shrink-0 rounded-full transition-opacity ${
                          isActive ? `${accent.dot} opacity-100` : 'bg-border-subtle opacity-60'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Precision Architectural Inspector Panel */}
          <div
            id="philosophy-inspector"
            role="tabpanel"
            aria-labelledby={`philosophy-tab-${activeStage.id}`}
            className="surface-titanium rounded-[24px] overflow-hidden relative"
          >
            {/* Dynamic Top Accent Hairline */}
            <div
              aria-hidden="true"
              className={`h-[2px] w-full bg-gradient-to-r ${activeAccent.topLine}`}
            />

            {/* Inspector Status Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-8 lg:px-10 py-4 border-b border-border-subtle/80 bg-midnight/40">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${activeAccent.dot}`}
                />
                <span className="type-meta text-soft-white">
                  Stage Inspector // {activeStage.step} of 0{totalStages}
                </span>
              </div>

              {/* Accessible Sequential Stepper Controls (44px min tap targets) */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous engineering stage"
                  className="cursor-pointer min-h-[44px] min-w-[44px] px-3 rounded-[12px] bg-navy border border-border-subtle hover:border-cyan/60 text-soft-white inline-flex items-center justify-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.1em] transition-colors"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next engineering stage"
                  className="cursor-pointer min-h-[44px] min-w-[44px] px-3 rounded-[12px] bg-navy border border-border-subtle hover:border-cyan/60 text-soft-white inline-flex items-center justify-center gap-1.5 text-[12px] font-mono uppercase tracking-[0.1em] transition-colors"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Animated Stage Specification Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  ease: motionConfig.easing,
                }}
                className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Left: Stage Step, Title, Summary & Engineering Detail */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-5">
                    <span
                      className={`font-display text-4xl sm:text-5xl font-bold leading-none tracking-[-0.04em] ${activeAccent.text}`}
                    >
                      {activeStage.step}
                    </span>

                    <div className="h-9 w-px bg-border-subtle" aria-hidden="true" />

                    <div>
                      <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-soft-white">
                        {activeStage.title}
                      </h3>
                      <p className="text-[14px] sm:text-[15px] text-soft-white/85 mt-0.5">
                        {activeStage.summary}
                      </p>
                    </div>
                  </div>

                  <p className="type-body text-muted-slate max-w-2xl">{activeStage.detail}</p>
                </div>

                {/* Right: Concrete Stage Deliverables */}
                <div className="lg:col-span-5 rounded-[18px] bg-midnight/70 border border-border-subtle p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-border-subtle/80">
                    <span className="type-meta text-muted-gray">Key Deliverables</span>
                    <span className={`font-mono text-[11px] tracking-[0.12em] ${activeAccent.text}`}>
                      {activeStage.step}.OUTPUT
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {activeStage.deliverables.map((deliverable, deliverableIndex) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-3 text-[15px] text-soft-white leading-snug"
                      >
                        <CheckCircle2
                          size={17}
                          aria-hidden="true"
                          className={`mt-0.5 shrink-0 ${activeAccent.text}`}
                        />
                        <span className="flex-1">{deliverable}</span>
                        <span className="font-mono text-[11px] text-muted-gray pt-0.5">
                          {activeStage.step}.{deliverableIndex + 1}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
