'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderGit2, Globe, Lock } from 'lucide-react';
import { PROJECTS_DATA, type ProjectAccent, type ProjectItem } from '@/data/projects';
import { motionConfig } from '@/lib/motionConfig';
import { getTechIcon } from '@/utils/techIcons';
import SceneHeader from '@/components/ui/SceneHeader';

type CaseStudyTabId = 'overview' | 'problem-solution' | 'architecture';

const CASE_STUDY_TABS: Array<{ id: CaseStudyTabId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem-solution', label: 'Problem & Solution' },
  { id: 'architecture', label: 'Architecture & Features' },
];

const PROJECT_ACCENT_STYLES: Record<
  ProjectAccent,
  {
    hex: string;
    text: string;
    icon: string;
    primaryBtn: string;
    glowBg: string;
    borderHover: string;
    activeTabBorder: string;
  }
> = {
  electric: {
    hex: '#477BFF',
    text: 'text-electric-bright',
    icon: 'w-3.5 h-3.5 text-electric-bright shrink-0',
    primaryBtn:
      'bg-electric text-white hover:bg-electric-bright border-electric/80 shadow-[0_10px_30px_rgba(71,123,255,0.28)]',
    glowBg: 'rgba(71, 123, 255, 0.16)',
    borderHover: 'rgba(71, 123, 255, 0.6)',
    activeTabBorder: 'border-electric/70 bg-electric/15 text-soft-white',
  },
  cyan: {
    hex: '#55E6FF',
    text: 'text-cyan',
    icon: 'w-3.5 h-3.5 text-cyan shrink-0',
    primaryBtn:
      'bg-cyan text-midnight font-semibold hover:bg-cyan/90 border-cyan/80 shadow-[0_10px_30px_rgba(85,230,255,0.22)]',
    glowBg: 'rgba(85, 230, 255, 0.14)',
    borderHover: 'rgba(85, 230, 255, 0.58)',
    activeTabBorder: 'border-cyan/70 bg-cyan/15 text-soft-white',
  },
  violet: {
    hex: '#9565FF',
    text: 'text-violet',
    icon: 'w-3.5 h-3.5 text-violet shrink-0',
    primaryBtn:
      'bg-violet text-white hover:bg-violet/90 border-violet/80 shadow-[0_10px_30px_rgba(149,101,255,0.26)]',
    glowBg: 'rgba(149, 101, 255, 0.16)',
    borderHover: 'rgba(149, 101, 255, 0.6)',
    activeTabBorder: 'border-violet/70 bg-violet/15 text-soft-white',
  },
};

function ProjectMediaFrame({ project }: { project: ProjectItem }) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const accent = PROJECT_ACCENT_STYLES[project.accent];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3.5, -3.5]), {
    stiffness: 180,
    damping: 22,
    mass: 0.5,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 180,
    damping: 22,
    mass: 0.5,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse') {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative"
      style={{ perspective: 1200 }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Subtle ambient illumination behind mockup */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[28px] blur-3xl pointer-events-none transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${accent.glowBg} 0%, transparent 72%)`,
          opacity: isHovered ? 1 : 0.45,
        }}
      />

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative rounded-[20px] surface-titanium overflow-hidden transition-[border-color,box-shadow] duration-300"
      >
        {/* Dynamic accent border illumination overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-300 z-20"
          style={{
            border: `1px solid ${accent.borderHover}`,
            opacity: isHovered ? 1 : 0,
            boxShadow: `inset 0 1px 0 rgba(233, 236, 245, 0.22), 0 24px 60px ${accent.glowBg}`,
          }}
        />

        {/* Sleek Browser Chrome Window Bezel */}
        <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3 bg-navy/95 border-b border-border-subtle">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-soft-white/15 border border-soft-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-soft-white/15 border border-soft-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-soft-white/15 border border-soft-white/20" />
          </div>

          <div className="min-w-0 flex-1 max-w-[340px] mx-auto px-3 py-1 rounded-full bg-midnight/85 border border-border-subtle/90 flex items-center justify-center gap-2">
            {project.liveUrl ? (
              <Lock className="w-3 h-3 text-muted-gray shrink-0" aria-hidden="true" />
            ) : (
              <FolderGit2 className="w-3 h-3 text-muted-gray shrink-0" aria-hidden="true" />
            )}
            <span className="font-mono text-[11px] text-muted-slate truncate">
              {project.domainLabel}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: accent.hex }}
            />
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-gray">
              {project.liveUrl ? 'Live' : 'Repo'}
            </span>
          </div>
        </div>

        {/* High-Resolution Project Screenshot Viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />

          {/* Subtle bottom vignette to ground frame chrome */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-midnight/50 to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
}

function ProjectShowcase({ project, index }: { project: ProjectItem; index: number }) {
  const [activeTab, setActiveTab] = useState<CaseStudyTabId>('overview');
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const accent = PROJECT_ACCENT_STYLES[project.accent];
  const isReversed = index % 2 === 1;

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, tabIdx: number) => {
    const count = CASE_STUDY_TABS.length;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (tabIdx + 1) % count;
      setActiveTab(CASE_STUDY_TABS[next].id);
      tabRefs.current[next]?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = (tabIdx - 1 + count) % count;
      setActiveTab(CASE_STUDY_TABS[prev].id);
      tabRefs.current[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveTab(CASE_STUDY_TABS[0].id);
      tabRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveTab(CASE_STUDY_TABS[count - 1].id);
      tabRefs.current[count - 1]?.focus();
    }
  };

  return (
    <motion.article
      initial={motionConfig.reveal.initial}
      whileInView={motionConfig.reveal.whileInView}
      viewport={motionConfig.viewport}
      transition={{ duration: motionConfig.duration.reveal, ease: motionConfig.easing }}
      aria-labelledby={`project-title-${project.id}`}
      className={index > 0 ? 'pt-16 sm:pt-20 lg:pt-24 border-t border-border-subtle/80' : ''}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
        {/* Media Column */}
        <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <ProjectMediaFrame project={project} />
        </div>

        {/* Editorial & Technical Case Study Column */}
        <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-4">
            <span className={`type-meta font-semibold ${accent.text}`}>{project.number}</span>
            <span aria-hidden="true" className="h-px w-6 bg-border-subtle" />
            <span className="type-meta text-muted-slate">{project.category}</span>
            <span aria-hidden="true" className="text-border-subtle font-mono text-xs">
              /
            </span>
            <span className="type-meta text-muted-gray">{project.year}</span>
          </div>

          {/* Project Title & Tagline */}
          <h3
            id={`project-title-${project.id}`}
            className="type-project text-soft-white mb-3.5"
          >
            {project.name}
          </h3>
          <p className="text-base sm:text-[17px] leading-relaxed text-muted-slate mb-6">
            {project.tagline}
          </p>

          {/* 3-Tab Case Study Switcher */}
          <div className="mb-7">
            <div
              role="tablist"
              aria-label={`${project.name} technical case study`}
              className="flex flex-wrap gap-2 mb-4"
            >
              {CASE_STUDY_TABS.map((tab, tabIdx) => {
                const isSelected = activeTab === tab.id;
                const tabId = `${project.id}-tab-${tab.id}`;
                const panelId = `${project.id}-panel-${tab.id}`;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tabIdx] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, tabIdx)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-[13px] font-medium tracking-tight transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? accent.activeTabBorder
                        : 'bg-navy/75 border-border-subtle text-muted-slate hover:text-soft-white hover:border-soft-white/25'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`${project.id}-panel-${activeTab}`}
              aria-labelledby={`${project.id}-tab-${activeTab}`}
              tabIndex={0}
              className="rounded-2xl bg-navy/70 border border-border-subtle/90 p-5 min-h-[168px]"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionConfig.duration.micro,
                      ease: motionConfig.easing,
                    }}
                  >
                    <p className={`type-meta mb-2 ${accent.text}`}>Product Overview</p>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-soft-white/90">
                      {project.overview}
                    </p>
                  </motion.div>
                )}

                {activeTab === 'problem-solution' && (
                  <motion.div
                    key="problem-solution"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionConfig.duration.micro,
                      ease: motionConfig.easing,
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <p className="type-meta text-muted-gray mb-1">Problem</p>
                      <p className="text-sm leading-relaxed text-muted-slate">{project.problem}</p>
                    </div>
                    <div className="pt-3 border-t border-border-subtle/70">
                      <p className={`type-meta mb-1 ${accent.text}`}>Engineered Solution</p>
                      <p className="text-sm leading-relaxed text-soft-white/92">
                        {project.solution}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'architecture' && (
                  <motion.div
                    key="architecture"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : motionConfig.duration.micro,
                      ease: motionConfig.easing,
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <p className={`type-meta mb-1 ${accent.text}`}>System Architecture</p>
                      <p className="font-mono text-xs sm:text-[13px] leading-relaxed text-soft-white/90">
                        {project.architecture}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-border-subtle/70">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug text-muted-slate"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Verified Technology Stack Badges */}
          <div className="mb-7">
            <p className="type-meta text-muted-gray mb-2.5">Verified Stack</p>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface/90 border border-border-subtle text-xs font-medium text-soft-white/90"
                >
                  {getTechIcon(tech, accent.icon)}
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* External Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} live demo`}
                className={`min-h-[44px] px-5 py-2.5 rounded-full border text-sm font-medium inline-flex items-center gap-2 transition-all duration-200 ${accent.primaryBtn}`}
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source repository on GitHub`}
              className={`min-h-[44px] px-5 py-2.5 rounded-full border text-sm font-medium inline-flex items-center gap-2 transition-all duration-200 ${
                project.liveUrl
                  ? 'bg-navy/90 border-border-subtle text-soft-white hover:border-soft-white/35 hover:bg-elevated'
                  : accent.primaryBtn
              }`}
            >
              <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View Repository</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWorks() {
  return (
    <section
      id="works"
      aria-label="Selected Works"
      className="relative py-24 sm:py-32 lg:py-40 overflow-x-clip"
    >
      {/* Subtle architectural section divider */}
      <div aria-hidden="true" className="section-container mb-20 sm:mb-24">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
      </div>

      <div className="section-container relative z-10">
        <SceneHeader
          code="04"
          label="Selected Works"
          title="ENGINEERED PRODUCTS."
          description="Production-minded applications built around clean domain boundaries, real persistence guarantees, and responsive interactive interfaces."
          accent="electric"
          className="mb-16 lg:mb-24"
        />

        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
