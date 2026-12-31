'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import React, { Component, useEffect, useState } from 'react';
import AmbientParticles from '@/components/motion/AmbientParticles';
import MagneticWrap from '@/components/motion/MagneticButton';
import { CONTACT_INFO } from '@/data/navigation';
import { usePointerPosition } from '@/hooks/usePointerPosition';
import { motionConfig } from '@/lib/motionConfig';

const HeroScene = dynamic(() => import('@/components/scenes/HeroScene'), {
  ssr: false,
});

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<WebGLErrorBoundaryProps, WebGLErrorBoundaryState> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

function StaticHeroArtwork() {
  return (
    <div
      className="relative h-full w-full flex items-center justify-center overflow-hidden"
      style={{
        maskImage: 'radial-gradient(closest-side at 50% 50%, #000 62%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(closest-side at 50% 50%, #000 62%, transparent 100%)',
      }}
    >
      <Image
        src="/assets/images/hero-core.jpg"
        alt="Abstract futuristic engineering core made of interlocking machined titanium rings and smoked glass prisms"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 52vw"
        className="object-cover object-[70%_50%] mix-blend-lighten select-none"
      />
    </div>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [canRender3D, setCanRender3D] = useState(false);
  const [isTabletOrSmaller, setIsTabletOrSmaller] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const pointerRef = usePointerPosition(!prefersReducedMotion && canRender3D);

  useEffect(() => {
    const checkViewport = () => {
      const width = window.innerWidth;
      setIsTabletOrSmaller(width < 1024);
      // Enable full interactive WebGL on desktop/tablet when WebGL is available and motion is allowed;
      // on compact mobile (< 640px) use the crisp static render to keep mobile GPU & battery optimal.
      setCanRender3D(!prefersReducedMotion && width >= 640 && detectWebGLSupport());
    };

    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, [prefersReducedMotion]);

  const scrollToWorks = () => {
    const el = document.getElementById('works');
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex items-center bg-midnight text-soft-white pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden"
    >
      {/* Localized Atmospheric Lighting Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] h-[620px] w-[620px] rounded-full blur-3xl"
        style={{
          opacity: 0.24,
          background: 'radial-gradient(circle, #477BFF 0%, #9565FF 48%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-[-10%] h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          opacity: 0.14,
          background: 'radial-gradient(circle, #9565FF 0%, #55E6FF 45%, transparent 76%)',
        }}
      />

      {/* Masked Technical Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-tech-grid" />

      {/* Subtle Ambient Micro-Particles */}
      <AmbientParticles count={34} />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-6 items-center">
          {/* LEFT: Editorial Identity, Headline, CTAs & Verified Links */}
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: motionConfig.duration.normal, ease: motionConfig.easing }}
              className="type-meta text-cyan mb-6"
            >
              SOFTWARE ENGINEER / FULL-STACK DEVELOPER
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.08,
                ease: motionConfig.easing,
              }}
              className="type-hero text-soft-white mb-7"
            >
              I BUILD SYSTEMS.
              <br />
              <span className="brand-gradient-text">I ENGINEER EXPERIENCES.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.16,
                ease: motionConfig.easing,
              }}
              className="type-body text-muted-slate max-w-xl mb-10"
            >
              I design and develop reliable digital products by combining software engineering,
              financial technology, and quality automation.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.24,
                ease: motionConfig.easing,
              }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 mb-12"
            >
              <MagneticWrap>
                <button
                  type="button"
                  onClick={scrollToWorks}
                  className="cursor-pointer w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-electric hover:bg-electric-bright text-white text-[14px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 shadow-[0_12px_32px_rgba(71,123,255,0.34)] hover:shadow-[0_16px_40px_rgba(71,123,255,0.46)] group"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    size={17}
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
                  className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-navy/90 border border-border-subtle hover:border-electric/70 text-soft-white text-[14px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 group"
                >
                  <span>Download Résumé</span>
                  <Download
                    size={16}
                    aria-hidden="true"
                    className="text-cyan transition-transform duration-200 group-hover:translate-y-0.5"
                  />
                </a>
              </MagneticWrap>
            </motion.div>

            {/* Verified Coordinates & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.32,
                ease: motionConfig.easing,
              }}
              className="pt-7 border-t border-border-subtle flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-muted-slate"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[12px] text-soft-white/90">
                <MapPin size={14} className="text-electric-bright" aria-hidden="true" />
                <span>Costa Rica</span>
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
                <Github size={15} className="text-muted-gray" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-soft-white transition-colors min-h-[44px] sm:min-h-0"
              >
                <Linkedin size={15} className="text-muted-gray" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-[12px] hover:text-cyan transition-colors min-h-[44px] sm:min-h-0"
              >
                <Mail size={14} className="text-muted-gray" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Interactive 3D Engineering Sculpture + Static High-Res Fallback */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: motionConfig.duration.cinematic,
              delay: 0.14,
              ease: motionConfig.easingCinematic,
            }}
            className="relative w-full h-[320px] sm:h-[420px] lg:h-[580px] xl:h-[630px]"
            aria-label="Interactive 3D engineering core sculpture"
            role="img"
          >
            {/* Radial depth pedestal glow behind the sculpture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(71,123,255,0.22) 0%, rgba(149,101,255,0.12) 48%, transparent 74%)',
              }}
            />

            {/* Instant static artwork visible immediately for fast LCP and permanent fallback */}
            <div
              className={`absolute inset-0 transition-opacity duration-700 ${
                canRender3D && sceneReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <StaticHeroArtwork />
            </div>

            {/* Interactive Three.js WebGL Engineering Core */}
            {canRender3D && (
              <WebGLErrorBoundary fallback={<StaticHeroArtwork />}>
                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    sceneReady ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <HeroScene
                    pointerRef={pointerRef}
                    reducedDetail={isTabletOrSmaller}
                    onReady={() => setSceneReady(true)}
                  />
                </div>
              </WebGLErrorBoundary>
            )}

            {/* Subtle spatial metadata readout */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:flex items-center justify-between absolute bottom-3 inset-x-4 font-mono text-[11px] tracking-[0.16em] uppercase text-muted-gray/80"
            >
              <span>CORE // TITANIUM.GLASS</span>
              <span>{canRender3D && sceneReady ? 'WEBGL · INTERACTIVE' : 'STATIC RENDER'}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
