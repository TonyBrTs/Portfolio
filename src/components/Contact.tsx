'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import Footer from '@/components/Footer';
import { CONTACT_INFO } from '@/data/navigation';
import { motionConfig } from '@/lib/motionConfig';

export default function Contact({ nombre }: { nombre: string }) {
  return (
    <section id="contact" className="relative w-full bg-dark text-white overflow-hidden">
      {/* Localized Electric Blue -> Violet ambient wash & abstract geometric motif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[560px] h-[560px] rounded-full opacity-[0.22] blur-3xl"
        style={{
          background: 'radial-gradient(circle, #315efb 0%, #7957f5 50%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-[6%] top-1/2 -translate-y-1/2 w-[360px] h-[360px]"
      >
        <div className="absolute inset-0 rounded-full border border-accent-blue-dark/20" />
        <div className="absolute inset-8 rounded-full border border-accent-violet-dark/25 border-dashed" />
        <div className="absolute inset-16 rounded-full border border-accent-cyan-dark/25 bg-gradient-to-br from-primary/15 via-violet/12 to-cyan/10" />
        <span className="absolute top-6 right-14 w-2.5 h-2.5 rounded-full bg-coral shadow-[0_0_14px_rgba(255,128,102,0.5)]" />
        <span className="absolute bottom-12 left-8 w-2 h-2 rounded-full bg-accent-cyan-dark" />
      </div>

      <div className="section-container relative z-10 pt-24 pb-20 md:pt-32 md:pb-24 lg:pt-36 lg:pb-28">
        <motion.div
          initial={motionConfig.reveal.initial}
          whileInView={motionConfig.reveal.whileInView}
          viewport={motionConfig.viewport}
          transition={{ duration: motionConfig.duration.slow, ease: motionConfig.easing }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-accent-cyan-dark mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-coral" aria-hidden="true" />
            <span>05 / Get In Touch</span>
          </p>

          <h2 className="text-[40px] sm:text-[52px] lg:text-[68px] font-semibold tracking-[-0.05em] leading-[1.03] text-white mb-5">
            Have a project{' '}
            <span className="bg-gradient-to-r from-accent-blue-dark via-accent-violet-dark to-accent-cyan-dark bg-clip-text text-transparent">
              in mind?
            </span>
          </h2>

          <p className="text-[17px] sm:text-[20px] text-dark-muted leading-[1.6] mb-10 max-w-xl">
            Let&apos;s build something meaningful together.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-3.5">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-primary hover:bg-primary-hover text-white text-[15px] font-medium shadow-[0_12px_28px_rgba(49,94,251,0.34)] transition-all duration-200 hover:-translate-y-0.5 group"
            >
              <Mail size={17} aria-hidden="true" />
              <span>{CONTACT_INFO.email}</span>
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-dark-surface border border-dark-border hover:border-accent-blue-dark text-white text-[14px] font-medium transition-all duration-200 hover:-translate-y-0.5 group"
            >
              <Github size={16} aria-hidden="true" className="text-accent-blue-dark" />
              <span>GitHub</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-dark-muted group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-dark-surface border border-dark-border hover:border-accent-violet-dark text-white text-[14px] font-medium transition-all duration-200 hover:-translate-y-0.5 group"
            >
              <Linkedin size={16} aria-hidden="true" className="text-accent-violet-dark" />
              <span>LinkedIn</span>
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-dark-muted group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>

      <Footer nombre={nombre} />
    </section>
  );
}
