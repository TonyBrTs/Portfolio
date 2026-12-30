'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import { CONTACT_INFO } from '@/data/navigation';
import { motionConfig } from '@/lib/motionConfig';

const SPECIALIZATION_MODULES = [
  {
    number: '01',
    title: 'Computer Science',
    description:
      'Pursuing a Computer Science degree at the University of Costa Rica, building secure, scalable full-stack platforms and digital experiences.',
    iconSrc: '/icons/icon_frontend.svg',
    iconAlt: 'Frontend and software engineering glass icon',
    spanClass: 'sm:col-span-2',
    surfaceClass: 'bg-[#EEF2FF] border-primary/20 hover:border-primary/45',
    watermarkClass: 'text-primary/10',
    tag: 'Engineering Core',
    tagClass: 'bg-surface/85 text-primary border-primary/15',
  },
  {
    number: '02',
    title: 'Finance & Accounting',
    description:
      'Technical foundation in accounting that connects business operations, financial workflows, and executive goals with software architecture.',
    iconSrc: '/icons/icon_fintech_data.svg',
    iconAlt: 'Fintech and data analytics glass icon',
    spanClass: 'sm:col-span-1',
    surfaceClass: 'bg-[#F4F0FF] border-violet/20 hover:border-violet/45',
    watermarkClass: 'text-violet/10',
    tag: 'Domain Lens',
    tagClass: 'bg-surface/85 text-violet border-violet/15',
  },
  {
    number: '03',
    title: 'QA & Automation',
    description:
      'Rigorous QA standards and workflow automation designed to reduce manual overhead and guarantee production reliability.',
    iconSrc: '/icons/icon_qa_automation.svg',
    iconAlt: 'QA and automation shield glass icon',
    spanClass: 'sm:col-span-1',
    surfaceClass: 'bg-[#ECF9FC] border-cyan/25 hover:border-cyan/50',
    watermarkClass: 'text-cyan/12',
    tag: 'Reliability',
    tagClass: 'bg-surface/85 text-[#068DA3] border-cyan/20',
  },
] as const;

const PROFILE_META = [
  { label: 'Location', value: 'Costa Rica', dotClass: 'bg-lime' },
  { label: 'Education', value: 'University of Costa Rica', dotClass: 'bg-primary' },
  { label: 'Focus', value: 'Full-Stack & Fintech', dotClass: 'bg-violet' },
  { label: 'Practice', value: 'Systems & QA Automation', dotClass: 'bg-cyan' },
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full editorial-canvas text-foreground border-t border-border-light py-24 md:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle architectural dot texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #15171d 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column (5 cols): Editorial Bio & Structured Metadata */}
          <div className="lg:col-span-5">
            <SectionHeading
              number="02"
              eyebrow="About Me"
              title="More than just code."
              description="I am a proactive learner and collaborative leader focused on delivering high-performance fintech solutions, ensuring robust system stability while optimizing user experiences through data-driven analysis."
              accent="violet"
            />

            <motion.div
              initial={motionConfig.reveal.initial}
              whileInView={motionConfig.reveal.whileInView}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.normal,
                delay: 0.1,
                ease: motionConfig.easing,
              }}
              className="mt-7"
            >
              <a
                href={CONTACT_INFO.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-primary hover:text-primary-hover transition-colors duration-200 group"
              >
                <span>View full curriculum vitae</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </motion.div>

            <motion.dl
              initial={motionConfig.reveal.initial}
              whileInView={motionConfig.reveal.whileInView}
              viewport={motionConfig.viewport}
              transition={{
                duration: motionConfig.duration.normal,
                delay: 0.16,
                ease: motionConfig.easing,
              }}
              className="mt-10 pt-8 border-t border-border-light grid grid-cols-2 gap-x-5 gap-y-5"
            >
              {PROFILE_META.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[16px] bg-surface/90 border border-border-light px-4 py-3.5 shadow-[0_2px_10px_rgba(21,23,29,0.03)]"
                >
                  <dt className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-muted mb-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${item.dotClass}`} aria-hidden="true" />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="text-[14px] sm:text-[15px] font-medium text-foreground leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column (7 cols): Asymmetric Color-Differentiated Modules with Custom ArtCraft Icons */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SPECIALIZATION_MODULES.map((mod, idx) => {
              const isLead = idx === 0;

              return (
                <motion.article
                  key={mod.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={motionConfig.viewport}
                  transition={{
                    duration: motionConfig.duration.normal,
                    delay: idx * 0.08,
                    ease: motionConfig.easing,
                  }}
                  className={`relative overflow-hidden rounded-[22px] border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(21,23,29,0.035)] ${mod.spanClass} ${mod.surfaceClass}`}
                >
                  {/* Editorial oversized numeral accent */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none select-none absolute -top-2 right-5 font-mono text-[68px] sm:text-[78px] font-bold leading-none tracking-[-0.06em] ${mod.watermarkClass}`}
                  >
                    {mod.number}
                  </span>

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-14 h-14 flex items-center justify-center shrink-0">
                        <Image
                          src={mod.iconSrc}
                          alt={mod.iconAlt}
                          width={56}
                          height={56}
                          className="w-14 h-14 object-contain drop-shadow-[0_6px_12px_rgba(17,24,39,0.14)]"
                        />
                      </div>

                      <span
                        className={`font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] px-3 py-1 rounded-full border ${mod.tagClass}`}
                      >
                        {mod.number} · {mod.tag}
                      </span>
                    </div>

                    <div className={isLead ? 'max-w-xl' : ''}>
                      <h3 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.03em] text-foreground mb-2.5">
                        {mod.title}
                      </h3>
                      <p className="text-[15px] text-[#4C525E] leading-[1.65]">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
