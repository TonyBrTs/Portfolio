'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Download,
  FileText,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import MagneticWrap from '@/components/motion/MagneticButton';
import SceneHeader from '@/components/ui/SceneHeader';
import {
  ENGINEERING_TIMELINE,
  IDENTITY_PILLARS,
  PROFILE_COORDINATES,
  type IdentityPillar,
  type TimelineEntry,
} from '@/data/experience';
import { CONTACT_INFO } from '@/data/navigation';
import { motionConfig } from '@/lib/motionConfig';

type TimelineFilter = 'All' | TimelineEntry['category'];

const TIMELINE_FILTERS: TimelineFilter[] = ['All', 'Experience', 'Education', 'Training'];

const PILLAR_EMBLEMS: Record<string, { src: string; alt: string }> = {
  'computer-science': {
    src: '/assets/icons/emblem-cs.svg',
    alt: 'VectorCraft geometric emblem for Computer Science systems architecture',
  },
  fintech: {
    src: '/assets/icons/emblem-fintech.svg',
    alt: 'VectorCraft geometric emblem for Fintech and financial engineering',
  },
  'qa-automation': {
    src: '/assets/icons/emblem-qa.svg',
    alt: 'VectorCraft geometric emblem for QA Automation and software verification',
  },
};

const PILLAR_ACCENT_STYLES: Record<
  IdentityPillar['accent'],
  {
    bar: string;
    numeral: string;
    rule: string;
    dot: string;
    badgeBorder: string;
    glow: string;
  }
> = {
  electric: {
    bar: 'bg-electric',
    numeral: 'text-electric-bright',
    rule: 'bg-electric/60',
    dot: 'bg-electric-bright',
    badgeBorder: 'border-electric/35 text-electric-bright bg-electric/10',
    glow: 'from-electric/12 via-transparent to-transparent',
  },
  violet: {
    bar: 'bg-violet',
    numeral: 'text-[#b28dff]',
    rule: 'bg-violet/60',
    dot: 'bg-[#b28dff]',
    badgeBorder: 'border-violet/35 text-[#c2a4ff] bg-violet/10',
    glow: 'from-violet/12 via-transparent to-transparent',
  },
  cyan: {
    bar: 'bg-cyan',
    numeral: 'text-cyan',
    rule: 'bg-cyan/60',
    dot: 'bg-cyan',
    badgeBorder: 'border-cyan/35 text-cyan bg-cyan/10',
    glow: 'from-cyan/12 via-transparent to-transparent',
  },
};

const CATEGORY_META: Record<
  TimelineEntry['category'],
  {
    dot: string;
    ring: string;
    badge: string;
    period: string;
  }
> = {
  Experience: {
    dot: 'bg-electric-bright',
    ring: 'border-electric/50 bg-electric/15',
    badge: 'border-electric/35 bg-electric/10 text-electric-bright',
    period: 'text-electric-bright',
  },
  Education: {
    dot: 'bg-[#b28dff]',
    ring: 'border-violet/50 bg-violet/15',
    badge: 'border-violet/35 bg-violet/10 text-[#c2a4ff]',
    period: 'text-[#c2a4ff]',
  },
  Training: {
    dot: 'bg-cyan',
    ring: 'border-cyan/50 bg-cyan/15',
    badge: 'border-cyan/35 bg-cyan/10 text-cyan',
    period: 'text-cyan',
  },
};

function CategoryIcon({ category }: { category: TimelineEntry['category'] }) {
  if (category === 'Experience') {
    return <Briefcase size={13} aria-hidden="true" />;
  }
  if (category === 'Education') {
    return <GraduationCap size={13} aria-hidden="true" />;
  }
  return <Sparkles size={13} aria-hidden="true" />;
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<TimelineFilter>('All');

  const filteredTimeline = useMemo(() => {
    if (activeFilter === 'All') return ENGINEERING_TIMELINE;
    return ENGINEERING_TIMELINE.filter((entry) => entry.category === activeFilter);
  }, [activeFilter]);

  const filterCounts = useMemo<Record<TimelineFilter, number>>(() => {
    return {
      All: ENGINEERING_TIMELINE.length,
      Experience: ENGINEERING_TIMELINE.filter((item) => item.category === 'Experience').length,
      Education: ENGINEERING_TIMELINE.filter((item) => item.category === 'Education').length,
      Training: ENGINEERING_TIMELINE.filter((item) => item.category === 'Training').length,
    };
  }, []);

  const revealInitial = motionConfig.reveal.initial;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full bg-midnight text-soft-white py-24 md:py-32 lg:py-36 border-t border-border-subtle/70 overflow-hidden"
    >
      {/* Localized Atmospheric Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[-12%] h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          opacity: 0.16,
          background: 'radial-gradient(circle, #9565FF 0%, #477BFF 46%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[-10%] h-[480px] w-[480px] rounded-full blur-3xl"
        style={{
          opacity: 0.12,
          background: 'radial-gradient(circle, #55E6FF 0%, #477BFF 44%, transparent 74%)',
        }}
      />

      <div className="section-container relative z-10">
        {/* Scene Header */}
        <div id="about-heading">
          <SceneHeader
            code="02"
            label="About"
            title="BEYOND CODE."
            description="Technology is not just about writing code. It is about understanding problems, designing systems, and creating reliable solutions."
            accent="violet"
            className="mb-14 md:mb-20"
          />
        </div>

        {/* PART 1: Asymmetric Editorial Spread (Architectural Visual + Engineering Profile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start mb-20 md:mb-28">
          {/* Left: Bespoke Architectural Artwork */}
          <motion.figure
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={motionConfig.viewport}
            transition={{
              duration: motionConfig.duration.cinematic,
              ease: motionConfig.easingCinematic,
            }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative aspect-[4/5] w-full rounded-[24px] overflow-hidden bg-navy border border-[rgba(233,236,245,0.14)] shadow-[0_24px_64px_rgba(3,5,12,0.55)]">
              <Image
                src="/assets/images/about-architecture.jpg"
                alt="Architectural composition of interlocking brushed titanium beams, smoked glass planes, and slate structural blocks lit by electric blue and violet accents"
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle Top-to-Bottom Depth Vignette for Legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/20 to-midnight/35"
              />

              {/* Top Architectural Coordinate Plate */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-midnight/75 backdrop-blur-md border border-[rgba(233,236,245,0.14)] font-mono text-[11px] tracking-[0.14em] uppercase text-soft-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
                  Systems &amp; Finance
                </span>
                <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-slate bg-midnight/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-border-subtle">
                  CR // UCR
                </span>
              </div>

              {/* Bottom Smoked-Glass Identity Caption */}
              <figcaption className="absolute bottom-4 left-4 right-4 surface-smoked-glass rounded-[16px] p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="type-meta text-cyan mb-1">Structural Perspective</p>
                    <p className="text-[14px] leading-snug text-soft-white font-medium">
                      {CONTACT_INFO.fullName}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] font-mono text-muted-slate">
                      <MapPin size={12} className="text-electric-bright" aria-hidden="true" />
                      <span>{CONTACT_INFO.location}</span>
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(233,236,245,0.14)] bg-midnight/60 font-mono text-[11px] text-soft-white"
                  >
                    02
                  </span>
                </div>
              </figcaption>
            </div>
          </motion.figure>

          {/* Right: Editorial Background Narrative, Coordinates Ledger & Full CV Link */}
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={motionConfig.viewport}
            transition={{
              duration: prefersReducedMotion ? 0 : motionConfig.duration.reveal,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: motionConfig.easing,
            }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div className="mb-9">
              <p className="type-meta text-[#c2a4ff] mb-4">
                ENGINEERING PERSPECTIVE // DUAL DISCIPLINE
              </p>

              <h3 className="font-heading text-2xl sm:text-[1.95rem] leading-[1.22] tracking-[-0.025em] font-semibold text-soft-white mb-6">
                Combining formal Computer Science engineering with real Accounting and Finance
                fluency.
              </h3>

              <div className="space-y-4 type-body text-muted-slate">
                <p>
                  As a Computer Science graduate from the Universidad de Costa Rica with a
                  technical diploma in Accounting and Finance from CTP Bolívar de Grecia, I
                  approach software from both sides of the equation: technical architecture and
                  operational business logic.
                </p>
                <p>
                  Across university systems such as Sistema SAC and ECCI Sistema de Selección, as
                  well as financial products like FinTrack, my focus stays consistent: modular
                  codebases, clear relational data models, and structured QA automation so
                  software holds up under real daily use.
                </p>
              </div>
            </div>

            {/* Verified Profile Coordinates Architectural Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-b border-border-subtle divide-y sm:divide-y-0 sm:gap-px bg-border-subtle/50 rounded-[16px] overflow-hidden mb-9">
              {PROFILE_COORDINATES.map((coord) => (
                <div
                  key={coord.label}
                  className="bg-navy/95 px-5 py-4 sm:px-6 sm:py-5 flex flex-col justify-between"
                >
                  <dt className="type-meta text-muted-gray mb-1.5">{coord.label}</dt>
                  <dd className="text-[15px] font-medium text-soft-white leading-snug">
                    {coord.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Direct Full CV Download / Preview CTA Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <MagneticWrap strength={7}>
                <a
                  href={CONTACT_INFO.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-electric hover:bg-electric-bright text-white text-[13px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 shadow-[0_10px_28px_rgba(71,123,255,0.28)] hover:shadow-[0_14px_34px_rgba(71,123,255,0.42)] group"
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>View Full CV</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </MagneticWrap>

              <a
                href={CONTACT_INFO.cvPath}
                download="CV_Anthony_Barrantes.pdf"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-navy border border-border-subtle hover:border-cyan/60 text-soft-white text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 group"
              >
                <Download
                  size={15}
                  aria-hidden="true"
                  className="text-cyan transition-transform duration-200 group-hover:translate-y-0.5"
                />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* PART 2: Editorial Architectural Stack for the Three Identity Pillars */}
        <div className="mb-24 md:mb-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="type-meta text-muted-gray mb-2">Core Disciplines</p>
              <h3 className="font-heading text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-soft-white">
                Three intersecting pillars of practice.
              </h3>
            </div>
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-muted-gray">
              03 VERIFIED PILLARS
            </p>
          </div>

          <div className="border-t border-b border-border-subtle divide-y divide-border-subtle">
            {IDENTITY_PILLARS.map((pillar, index) => {
              const accent = PILLAR_ACCENT_STYLES[pillar.accent];

              return (
                <motion.article
                  key={pillar.id}
                  initial={revealInitial}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={motionConfig.viewport}
                  transition={{
                    duration: prefersReducedMotion ? 0 : motionConfig.duration.reveal,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: motionConfig.easing,
                  }}
                  className="group relative py-8 md:py-10 lg:py-11 pl-5 sm:pl-7 transition-colors duration-300 hover:bg-navy/55"
                >
                  {/* Distinct Left Accent Hairline */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-6 bottom-6 w-[2px] rounded-full opacity-75 transition-all duration-300 group-hover:opacity-100 group-hover:top-4 group-hover:bottom-4 ${accent.bar}`}
                  />

                  {/* Subtle Directional Hover Wash */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${accent.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
                    {/* Oversized Index Numeral + VectorCraft Emblem */}
                    <div className="md:col-span-2 flex items-center md:flex-col md:items-start gap-3.5">
                      {PILLAR_EMBLEMS[pillar.id] && (
                        <Image
                          src={PILLAR_EMBLEMS[pillar.id].src}
                          alt={PILLAR_EMBLEMS[pillar.id].alt}
                          width={64}
                          height={64}
                          className="w-16 h-16 shrink-0 drop-shadow-[0_12px_24px_rgba(7,9,18,0.75)] transition-transform duration-300 group-hover:scale-105"
                        />
                      )}
                      <div className="flex items-center md:flex-col md:items-start gap-2.5">
                        <span
                          className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-none font-bold tracking-[-0.04em] ${accent.numeral}`}
                        >
                          {pillar.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-px w-8 md:w-10 ${accent.rule}`}
                        />
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="md:col-span-4">
                      <h4 className="font-heading text-2xl lg:text-[1.75rem] leading-tight font-semibold tracking-[-0.025em] text-soft-white mb-2">
                        {pillar.title}
                      </h4>
                      <p className="text-[14px] md:text-[15px] text-muted-slate leading-relaxed">
                        {pillar.subtitle}
                      </p>
                    </div>

                    {/* Description & Verified Evidence */}
                    <div className="md:col-span-6 space-y-4">
                      <p className="type-body text-muted-slate">{pillar.description}</p>

                      <div className="pt-3 border-t border-border-subtle/70 flex items-start gap-2.5">
                        <ShieldCheck
                          size={16}
                          aria-hidden="true"
                          className={`mt-0.5 shrink-0 ${accent.numeral}`}
                        />
                        <p className="font-mono text-[12px] leading-relaxed tracking-[0.04em] text-soft-white/90">
                          <span className="text-muted-gray uppercase tracking-[0.12em] mr-2">
                            Evidence:
                          </span>
                          {pillar.evidence}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* PART 3: Verified Engineering & Academic Timeline */}
        <motion.div
          initial={revealInitial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={motionConfig.viewport}
          transition={{
            duration: prefersReducedMotion ? 0 : motionConfig.duration.reveal,
            ease: motionConfig.easing,
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="type-meta text-cyan mb-2">Verified Track Record</p>
              <h3 className="font-heading text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-soft-white">
                Engineering &amp; Academic Timeline
              </h3>
            </div>

            {/* Accessible Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter timeline entries by category"
              className="flex flex-wrap items-center gap-2 p-1.5 rounded-[16px] bg-navy border border-border-subtle"
            >
              {TIMELINE_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                const count = filterCounts[filter];

                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    id={`timeline-tab-${filter.toLowerCase()}`}
                    aria-selected={isSelected}
                    aria-controls="engineering-timeline-panel"
                    onClick={() => setActiveFilter(filter)}
                    className={`cursor-pointer min-h-[44px] px-4 sm:px-5 rounded-[12px] text-[13px] font-medium inline-flex items-center gap-2 transition-all duration-200 ${
                      isSelected
                        ? 'bg-electric text-white shadow-[0_6px_20px_rgba(71,123,255,0.32)]'
                        : 'text-muted-slate hover:text-soft-white hover:bg-surface/80'
                    }`}
                  >
                    <span>{filter}</span>
                    <span
                      className={`font-mono text-[11px] px-1.5 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-midnight/25 text-white'
                          : 'bg-midnight/70 text-muted-gray'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vertical Timeline Rail */}
          <div
            id="engineering-timeline-panel"
            role="tabpanel"
            aria-labelledby={`timeline-tab-${activeFilter.toLowerCase()}`}
            className="relative pl-7 sm:pl-10"
          >
            {/* Continuous Architectural Vertical Rail */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-electric/70 via-border-subtle to-transparent"
            />

            <AnimatePresence mode="wait">
              <motion.ol
                key={activeFilter}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : motionConfig.duration.micro,
                  ease: motionConfig.easing,
                }}
                className="space-y-5"
              >
                {filteredTimeline.map((entry) => {
                  const meta = CATEGORY_META[entry.category];

                  return (
                    <li
                      key={`${entry.period}-${entry.role}-${entry.organization}`}
                      className="relative"
                    >
                      {/* Precision Timeline Node Marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-7 sm:-left-10 top-6 h-[22px] w-[22px] sm:h-[30px] sm:w-[30px] rounded-full border flex items-center justify-center bg-midnight ${meta.ring}`}
                      >
                        <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                      </span>

                      {/* Timeline Entry Row */}
                      <div className="rounded-[18px] bg-navy/85 border border-border-subtle hover:border-[rgba(233,236,245,0.22)] transition-colors duration-200 p-5 sm:p-6 lg:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                          <span
                            className={`font-mono text-[12px] tracking-[0.12em] uppercase ${meta.period}`}
                          >
                            {entry.period}
                          </span>

                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] tracking-[0.1em] uppercase ${meta.badge}`}
                          >
                            <CategoryIcon category={entry.category} />
                            <span>{entry.category}</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start">
                          <div className="lg:col-span-5">
                            <h4 className="font-heading text-lg sm:text-xl font-semibold text-soft-white leading-snug">
                              {entry.role}
                            </h4>
                            <p className="mt-1 text-[14px] font-medium text-soft-white/85">
                              {entry.organization}
                            </p>
                            <p className="mt-1 font-mono text-[12px] text-muted-gray">
                              {entry.location}
                            </p>
                          </div>

                          <p className="lg:col-span-7 text-[15px] leading-[1.7] text-muted-slate">
                            {entry.summary}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </motion.ol>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
