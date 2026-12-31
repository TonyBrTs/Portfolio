'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import Footer from '@/components/Footer';
import MagneticWrap from '@/components/motion/MagneticButton';
import { CONTACT_INFO } from '@/data/navigation';
import { motionConfig } from '@/lib/motionConfig';

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  // Subtle mouse-move parallax for the titanium portal centerpiece (M14)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const portalX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const portalY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });
  const ringsX = useSpring(rawX, { stiffness: 90, damping: 20, mass: 0.9 });
  const ringsY = useSpring(rawY, { stiffness: 90, damping: 20, mass: 0.9 });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handlePortalPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * 18);
    rawY.set(relY * 18);
  };

  const handlePortalPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_INFO.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        if (copyTimerRef.current !== null) {
          window.clearTimeout(copyTimerRef.current);
        }
        copyTimerRef.current = window.setTimeout(() => {
          setCopied(false);
        }, 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-midnight text-soft-white overflow-hidden border-t border-border-subtle/70"
    >
      {/* Atmospheric closing glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[680px] w-[680px] rounded-full blur-3xl"
        style={{
          opacity: 0.2,
          background:
            'radial-gradient(circle, #477BFF 0%, #9565FF 42%, rgba(85, 230, 255, 0.18) 64%, transparent 78%)',
        }}
      />

      {/* Masked architectural grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-tech-grid opacity-60" />

      <div className="section-container relative z-10 pt-24 pb-24 md:pt-32 md:pb-28 lg:pt-36 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-14 lg:gap-12 items-center">
          {/* LEFT: Editorial closing statement & direct engineering actions */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionConfig.viewport}
              transition={{ duration: motionConfig.duration.normal, ease: motionConfig.easing }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="type-meta font-medium text-cyan">06 / CONTACT</span>
              <span aria-hidden="true" className="h-px w-10 bg-electric/65" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.06,
                ease: motionConfig.easing,
              }}
              className="type-section text-soft-white mb-6"
            >
              LET&apos;S BUILD{' '}
              <span className="brand-gradient-text block sm:inline">SOMETHING GREAT.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.12,
                ease: motionConfig.easing,
              }}
              className="type-body text-muted-slate max-w-xl mb-10"
            >
              Have an interesting project, technical challenge, or opportunity? Let&apos;s connect.
            </motion.p>

            {/* Primary Email CTA + Accessible Copy Email Control */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.18,
                ease: motionConfig.easing,
              }}
              className="flex flex-col sm:flex-row sm:items-center gap-4 mb-10"
            >
              <MagneticWrap>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-electric hover:bg-electric-bright text-white text-[14px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 shadow-[0_12px_32px_rgba(71,123,255,0.34)] hover:shadow-[0_16px_40px_rgba(71,123,255,0.48)] group"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Send an Email</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </MagneticWrap>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={
                  copied
                    ? `Email address ${CONTACT_INFO.email} copied to clipboard`
                    : `Copy email address ${CONTACT_INFO.email}`
                }
                className={`cursor-pointer w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border text-[13px] font-mono tracking-[0.04em] transition-all duration-200 ${
                  copied
                    ? 'bg-cyan/12 border-cyan/60 text-cyan'
                    : 'bg-navy/90 border-border-subtle hover:border-electric/70 text-soft-white hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={15} aria-hidden="true" className="text-cyan shrink-0" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} aria-hidden="true" className="text-muted-gray shrink-0" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <span className="sr-only" role="status" aria-live="polite">
                {copied ? `Copied ${CONTACT_INFO.email} to clipboard` : ''}
              </span>
            </motion.div>

            {/* Direct Address & Location Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.24,
                ease: motionConfig.easing,
              }}
              className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-mono text-muted-slate"
            >
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 text-soft-white/95 hover:text-cyan transition-colors min-h-[44px] sm:min-h-0"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_rgba(85,230,255,0.8)]"
                />
                <span>{CONTACT_INFO.email}</span>
              </a>

              <span className="hidden sm:inline text-border-subtle" aria-hidden="true">
                /
              </span>

              <span className="inline-flex items-center gap-1.5 text-muted-slate">
                <MapPin size={14} className="text-electric-bright" aria-hidden="true" />
                <span>{CONTACT_INFO.location}</span>
              </span>
            </motion.div>

            {/* Secondary Verified Links: GitHub, LinkedIn, Download Résumé */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.reveal,
                delay: 0.3,
                ease: motionConfig.easing,
              }}
              className="pt-7 border-t border-border-subtle flex flex-wrap items-center gap-3"
            >
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy/80 border border-border-subtle hover:border-electric/65 text-[13px] font-medium text-soft-white hover:text-white transition-all duration-200 group"
              >
                <Github size={15} className="text-muted-slate group-hover:text-cyan transition-colors" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="text-muted-gray group-hover:text-soft-white transition-colors" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy/80 border border-border-subtle hover:border-electric/65 text-[13px] font-medium text-soft-white hover:text-white transition-all duration-200 group"
              >
                <Linkedin size={15} className="text-muted-slate group-hover:text-cyan transition-colors" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="text-muted-gray group-hover:text-soft-white transition-colors" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-navy/80 border border-border-subtle hover:border-cyan/65 text-[13px] font-medium text-soft-white hover:text-white transition-all duration-200 group"
              >
                <Download size={15} className="text-cyan transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                <span>Download Résumé</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Futuristic Circular Titanium & Smoked-Glass Portal Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={motionConfig.viewport}
            transition={{
              duration: motionConfig.duration.cinematic,
              delay: 0.1,
              ease: motionConfig.easingCinematic,
            }}
            onPointerMove={handlePortalPointerMove}
            onPointerLeave={handlePortalPointerLeave}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[470px] aspect-square flex items-center justify-center select-none"
          >
            {/* Outer soft halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(71,123,255,0.28) 0%, rgba(149,101,255,0.16) 46%, transparent 74%)',
              }}
            />

            {/* Precision rotating concentric chrome & electric-blue SVG orbital rings */}
            <motion.div
              aria-hidden="true"
              style={{ x: ringsX, y: ringsY }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              {/* Outer clockwise orbital ring */}
              <svg
                viewBox="0 0 460 460"
                className="absolute inset-0 h-full w-full animate-slow-orbit"
                fill="none"
              >
                <defs>
                  <linearGradient id="portalOuterRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#55E6FF" stopOpacity="0.65" />
                    <stop offset="50%" stopColor="#477BFF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#9565FF" stopOpacity="0.55" />
                  </linearGradient>
                </defs>
                <circle
                  cx="230"
                  cy="230"
                  r="222"
                  stroke="url(#portalOuterRing)"
                  strokeWidth="1"
                  strokeDasharray="10 14 44 14"
                />
                <circle cx="230" cy="8" r="3" fill="#55E6FF" />
                <circle cx="230" cy="452" r="2.5" fill="#9565FF" fillOpacity="0.85" />
              </svg>

              {/* Inner counter-clockwise precision chrome ring */}
              <svg
                viewBox="0 0 460 460"
                className="absolute inset-[6%] h-[88%] w-[88%] animate-slow-orbit-reverse"
                fill="none"
              >
                <circle
                  cx="230"
                  cy="230"
                  r="218"
                  stroke="rgba(233, 236, 245, 0.2)"
                  strokeWidth="1"
                  strokeDasharray="2 10"
                />
                <path
                  d="M 230 12 A 218 218 0 0 1 342 43"
                  stroke="#477BFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M 230 448 A 218 218 0 0 1 118 417"
                  stroke="#55E6FF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                />
              </svg>
            </motion.div>

            {/* Machined Titanium & Smoked-Glass Portal Image */}
            <motion.div
              style={{ x: portalX, y: portalY }}
              className="relative w-[82%] h-[82%] rounded-full overflow-hidden flex items-center justify-center"
            >
              <Image
                src="/assets/images/contact-portal.jpg"
                alt="Circular machined titanium and smoked glass portal with electric blue luminescence"
                fill
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 350px, 390px"
                className="object-cover object-center mix-blend-lighten"
              />

              {/* Subtle smoked-glass inner aperture highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[22%] rounded-full border border-soft-white/10"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, rgba(85,230,255,0.08), rgba(7,9,18,0.28) 68%)',
                }}
              />

              {/* Minimal center telemetry stamp */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-10 flex flex-col items-center justify-center text-center px-4"
              >
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-cyan/85 mb-1.5">
                  PORTAL // 06
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-soft-white/80">
                  OPEN CHANNEL
                </span>
              </div>
            </motion.div>

            {/* Corner precision ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:flex items-center justify-between absolute -bottom-2 inset-x-4 font-mono text-[10px] tracking-[0.18em] uppercase text-muted-gray/80"
            >
              <span>TITANIUM.APERTURE</span>
              <span>CR // UTC-6</span>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </section>
  );
}
