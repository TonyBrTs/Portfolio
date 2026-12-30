'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import HeroVisual from '@/components/HeroVisual';
import { CONTACT_INFO } from '@/data/navigation';
import { motionConfig } from '@/lib/motionConfig';

interface HeroProps {
  nombre: string;
}

export default function Hero({ nombre }: HeroProps) {
  const nameParts = nombre.trim().split(/\s+/);
  const firstName = nameParts[0] ?? 'Anthony';
  const lastName = nameParts[1] ?? 'Barrantes';

  const scrollToPortfolio = () => {
    const elem = document.getElementById('portfolio');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full editorial-canvas text-foreground pt-28 pb-20 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 overflow-hidden"
    >
      {/* Controlled ambient color halos on Warm Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 w-[560px] h-[560px] rounded-full blur-3xl"
        style={{
          opacity: 0.14,
          background: 'radial-gradient(circle, #315efb 0%, #7957f5 50%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full blur-3xl"
        style={{
          opacity: 0.1,
          background: 'radial-gradient(circle, #7957f5 0%, #08b9d6 55%, transparent 76%)',
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Introduction */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: motionConfig.duration.normal, ease: motionConfig.easing }}
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-primary">
                <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                <span>Software Engineer</span>
              </span>
              <span className="text-border-light" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-muted">
                Costa Rica
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.slow,
                delay: 0.06,
                ease: motionConfig.easing,
              }}
              className="text-[50px] sm:text-[68px] lg:text-[88px] xl:text-[104px] font-semibold tracking-[-0.055em] leading-[0.94] text-foreground mb-7"
            >
              {firstName}
              <br />
              <span className="bg-gradient-to-r from-primary via-[#4f59f8] to-violet bg-clip-text text-transparent">
                {lastName}
              </span>
              <span className="text-primary">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.slow,
                delay: 0.14,
                ease: motionConfig.easing,
              }}
              className="text-[16px] sm:text-[18px] lg:text-[19px] text-muted leading-[1.68] max-w-[520px] mb-9"
            >
              I transform complex logic into high-impact digital experiences through clean code,
              modern architecture, and attention to detail.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.slow,
                delay: 0.2,
                ease: motionConfig.easing,
              }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={scrollToPortfolio}
                className="cursor-pointer inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white text-[15px] font-medium shadow-[0_10px_24px_rgba(49,94,251,0.28)] hover:shadow-[0_14px_30px_rgba(49,94,251,0.36)] transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>

              <a
                href={CONTACT_INFO.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface border border-border-light hover:border-foreground/30 hover:text-primary text-foreground text-[15px] font-medium shadow-[0_2px_10px_rgba(21,23,29,0.04)] transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <span>Download CV</span>
                <Download
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>
            </motion.div>

            {/* Minimal Real Credibility Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: motionConfig.duration.slow,
                delay: 0.28,
                ease: motionConfig.easing,
              }}
              className="mt-10 pt-6 border-t border-border-light flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>Computer Science · UCR</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-violet" aria-hidden="true" />
                <span>Full-Stack &amp; Fintech</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan" aria-hidden="true" />
                <span>QA Automation</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive Engineering Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: motionConfig.duration.slow,
              delay: 0.16,
              ease: motionConfig.easing,
            }}
            className="w-full"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
