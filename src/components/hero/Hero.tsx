'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import AmbientParticles from '@/components/motion/AmbientParticles';
import MagneticWrap from '@/components/motion/MagneticButton';
import { CONTACT_INFO } from '@/data/navigation';
import { motionConfig } from '@/lib/motionConfig';

const QUICK_INDEX = [
  { code: '01', label: 'Selected Works', detail: 'FinTrack · OmniStock · Palco', target: 'works' },
  { code: '02', label: 'Technical Arsenal', detail: 'Full-Stack · Data · QA', target: 'arsenal' },
  { code: '03', label: 'Engineering Process', detail: 'Discover to Deploy', target: 'philosophy' },
] as const;

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const stageVideoRef = useRef<HTMLVideoElement | null>(null);

  // Multi-depth spring parallax for the Hero 3D centerpiece (M02 / M03)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.7 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.7 });

  const stageRotateX = useTransform(smoothY, [-1, 1], [6.5, -6.5]);
  const stageRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);

  const ringsX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const ringsY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const coreX = useTransform(smoothX, [-1, 1], [12, -12]);
  const coreY = useTransform(smoothY, [-1, 1], [10, -10]);

  const chipTopX = useTransform(smoothX, [-1, 1], [18, -18]);
  const chipTopY = useTransform(smoothY, [-1, 1], [12, -12]);

  const chipBottomX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const chipBottomY = useTransform(smoothY, [-1, 1], [-12, 12]);

  useEffect(() => {
    const video = stageVideoRef.current;
    if (!video) return;
    if (prefersReducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay restriction fallback: high-res poster remains visible
      });
    }
  }, [prefersReducedMotion]);

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleHeroPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-midnight text-soft-white pt-24 sm:pt-28 pb-8 overflow-hidden"
    >
      {/* Layered Studio Atmospheric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[680px] w-[680px] rounded-full blur-3xl"
        style={{
          opacity: 0.28,
          background:
            'radial-gradient(circle, rgba(71,123,255,0.9) 0%, rgba(149,101,255,0.52) 44%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] right-[12%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          opacity: 0.16,
          background: 'radial-gradient(circle, #55E6FF 0%, #477BFF 46%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-[-8%] h-[540px] w-[540px] rounded-full blur-3xl"
        style={{
          opacity: 0.14,
          background: 'radial-gradient(circle, #9565FF 0%, #477BFF 48%, transparent 76%)',
        }}
      />

      {/* Masked Technical Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-tech-grid" />

      {/* Subtle Ambient Micro-Particles */}
      <AmbientParticles count={36} />

      {/* Main Split Editorial & Kinetic Stage */}
      <div className="section-container relative z-10 flex-1 flex items-center py-6 md:py-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] gap-12 lg:gap-8 items-center">
          {/* LEFT: Monumental Engineering Identity & Navigation Cockpit */}
          <div className="max-w-2xl">
            {/* Editorial Identity Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: motionConfig.duration.normal, ease: motionConfig.easing }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-7"
            >
              <span className="font-mono text-[12px] font-medium tracking-[0.18em] uppercase text-soft-white">
                {CONTACT_INFO.name}
              </span>
              <span aria-hidden="true" className="h-px w-7 bg-electric/75" />
              <span className="type-meta text-cyan">
                Software Engineer / Full-Stack
              </span>
            </motion.div>

            {/* Sculpted Architectural Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.08,
                ease: motionConfig.easing,
              }}
              className="type-hero mb-7"
            >
              <span className="block text-[#F4F6FC]">I BUILD SYSTEMS.</span>
              <span className="block text-[#A9B6D3]">I ENGINEER</span>
              <span className="block brand-gradient-text">EXPERIENCES.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.16,
                ease: motionConfig.easing,
              }}
              className="type-body text-muted-slate max-w-[34rem] mb-9"
            >
              I design and develop reliable digital products by combining software engineering,
              financial technology, and quality automation.
            </motion.p>

            {/* Primary & Secondary Machined CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.24,
                ease: motionConfig.easing,
              }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5 mb-11"
            >
              <MagneticWrap>
                <button
                  type="button"
                  onClick={() => scrollTo('works')}
                  className="cursor-pointer w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-electric hover:bg-electric-bright text-white text-[13px] font-semibold tracking-[0.09em] uppercase border border-white/20 transition-all duration-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_14px_36px_rgba(71,123,255,0.36)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_18px_44px_rgba(71,123,255,0.48)] group"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </button>
              </MagneticWrap>

              <MagneticWrap strength={7}>
                <a
                  href={CONTACT_INFO.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-navy/85 hover:bg-elevated border border-border-subtle hover:border-cyan/60 text-soft-white text-[13px] font-semibold tracking-[0.09em] uppercase transition-all duration-200 shadow-[inset_0_1px_0_rgba(233,236,245,0.08)] group"
                >
                  <span>Download Résumé</span>
                  <Download
                    size={15}
                    aria-hidden="true"
                    className="text-cyan transition-transform duration-200 group-hover:translate-y-0.5"
                  />
                </a>
              </MagneticWrap>
            </motion.div>

            {/* Architectural Quick-Jump Domain Index */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.32,
                ease: motionConfig.easing,
              }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-border-subtle/80"
            >
              {QUICK_INDEX.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => scrollTo(item.target)}
                  className="cursor-pointer group text-left rounded-2xl bg-navy/45 hover:bg-navy/90 border border-border-subtle/75 hover:border-electric/55 px-4 py-3.5 min-h-[44px] transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-cyan">
                      {item.code}
                    </span>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="text-muted-gray group-hover:text-electric-bright transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <p className="font-heading text-[13px] font-semibold text-soft-white leading-snug mb-0.5">
                    {item.label}
                  </p>
                  <p className="font-mono text-[10px] tracking-[0.04em] text-muted-gray truncate">
                    {item.detail}
                  </p>
                </button>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Multi-Layer ArtCraft Kinetic Stage + Centered 3D Titanium Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: motionConfig.duration.cinematic,
              delay: 0.14,
              ease: motionConfig.easingCinematic,
            }}
            style={{ perspective: 1400 }}
            className="relative mx-auto w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[600px] aspect-square flex items-center justify-center"
            aria-label="Interactive titanium and smoked glass engineering core sculpture"
            role="img"
          >
            {/* Volumetric pedestal bloom behind the kinetic stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(71,123,255,0.34) 0%, rgba(149,101,255,0.2) 45%, rgba(85,230,255,0.06) 66%, transparent 78%)',
              }}
            />

            {/* 3D Tilting Spatial Rig */}
            <motion.div
              style={{
                rotateX: stageRotateX,
                rotateY: stageRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Depth Plane 0: EffectCraft 800p 60fps VP9 RGBA Kinetic Orbital Stage */}
              <motion.div
                aria-hidden="true"
                style={{ x: ringsX, y: ringsY }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <video
                  ref={stageVideoRef}
                  src="/assets/videos/hero-stage-rings.webm"
                  poster="/assets/images/hero-stage-rings-poster.png"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="h-full w-full object-contain select-none"
                />
              </motion.div>

              {/* Depth Plane +1: Centered 1:1 Titanium & Smoked-Glass Gyroscopic Sculpture */}
              <motion.div
                style={{ x: coreX, y: coreY }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-[78%] h-[78%] rounded-full flex items-center justify-center"
              >
                <div
                  className="relative h-full w-full"
                  style={{
                    maskImage:
                      'radial-gradient(closest-side at 50% 50%, #000 72%, transparent 100%)',
                    WebkitMaskImage:
                      'radial-gradient(closest-side at 50% 50%, #000 72%, transparent 100%)',
                  }}
                >
                  <Image
                    src="/assets/images/hero-sculpture.jpg"
                    alt="Three interlocking machined titanium and chrome gyroscopic rings suspending a smoked glass octahedron prism"
                    fill
                    priority
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, 480px"
                    className="object-contain object-center mix-blend-lighten select-none"
                  />
                </div>
              </motion.div>

              {/* Depth Plane +2: Real Verified Floating Smoked-Glass Telemetry Chips (sm+) */}
              <motion.div
                aria-hidden="true"
                style={{ x: chipTopX, y: chipTopY }}
                className="pointer-events-none hidden sm:flex flex-col gap-0.5 absolute top-[8%] left-[-2%] lg:left-[-4%] surface-smoked-glass rounded-2xl px-4 py-2.5 shadow-[0_18px_42px_rgba(3,5,12,0.65)]"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-cyan">
                  Full-Stack &amp; Fintech
                </span>
                <span className="font-mono text-[11px] text-soft-white/95">
                  Go · Next.js · .NET · PostgreSQL
                </span>
              </motion.div>

              <motion.div
                aria-hidden="true"
                style={{ x: chipBottomX, y: chipBottomY }}
                className="pointer-events-none hidden sm:flex flex-col gap-0.5 absolute bottom-[9%] right-[-2%] lg:right-[-3%] surface-smoked-glass rounded-2xl px-4 py-2.5 shadow-[0_18px_42px_rgba(3,5,12,0.65)]"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-violet">
                  B.Sc. Computer Science
                </span>
                <span className="font-mono text-[11px] text-soft-white/95">
                  University of Costa Rica · QA
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Coordinate & Social Anchor Rail */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: motionConfig.duration.reveal,
          delay: 0.4,
          ease: motionConfig.easing,
        }}
        className="section-container relative z-10 pt-5 border-t border-border-subtle/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-muted-slate"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-soft-white/90">
            <MapPin size={13} className="text-electric-bright" aria-hidden="true" />
            <span>{CONTACT_INFO.location}</span>
          </span>

          <span className="hidden sm:inline text-border-subtle" aria-hidden="true">
            /
          </span>

          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-soft-white transition-colors min-h-[44px] sm:min-h-0"
          >
            <Github size={14} className="text-muted-gray" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-soft-white transition-colors min-h-[44px] sm:min-h-0"
          >
            <Linkedin size={14} className="text-muted-gray" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] hover:text-cyan transition-colors min-h-[44px] sm:min-h-0"
          >
            <Mail size={13} className="text-muted-gray" aria-hidden="true" />
            <span>{CONTACT_INFO.email}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="cursor-pointer hidden md:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-gray hover:text-cyan transition-colors group"
        >
          <span>Scroll to explore</span>
          <ArrowDown
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-y-0.5"
          />
        </button>
      </motion.div>
    </section>
  );
}
