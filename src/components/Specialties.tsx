'use client';

import { motion } from 'framer-motion';
import { GitBranch } from 'lucide-react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import TechnologyBadge, { BadgeAccent } from '@/components/ui/TechnologyBadge';
import { SKILL_GROUPS, SkillIconKey } from '@/data/skills';
import { motionConfig } from '@/lib/motionConfig';
import { getTechIcon } from '@/utils/techIcons';

const CUSTOM_GROUP_ICONS: Partial<Record<SkillIconKey, { src: string; alt: string }>> = {
  frontend: { src: '/icons/icon_frontend.svg', alt: 'Frontend Development icon' },
  backend: { src: '/icons/icon_backend.svg', alt: 'Backend Development icon' },
  database: { src: '/icons/icon_fintech_data.svg', alt: 'Database and Data icon' },
  quality: { src: '/icons/icon_qa_automation.svg', alt: 'Quality and Testing icon' },
};

const GROUP_ACCENT_STYLES: Record<
  BadgeAccent,
  {
    borderHover: string;
    topBar: string;
    iconBox: string;
    numberText: string;
    countDot: string;
  }
> = {
  blue: {
    borderHover: 'hover:border-accent-blue-dark/55',
    topBar: 'from-primary via-accent-blue-dark to-transparent',
    iconBox: 'bg-primary/15 border-primary/30 text-accent-blue-dark',
    numberText: 'text-accent-blue-dark',
    countDot: 'bg-accent-blue-dark',
  },
  violet: {
    borderHover: 'hover:border-accent-violet-dark/55',
    topBar: 'from-violet via-accent-violet-dark to-transparent',
    iconBox: 'bg-violet/15 border-violet/30 text-accent-violet-dark',
    numberText: 'text-accent-violet-dark',
    countDot: 'bg-accent-violet-dark',
  },
  cyan: {
    borderHover: 'hover:border-accent-cyan-dark/55',
    topBar: 'from-cyan via-accent-cyan-dark to-transparent',
    iconBox: 'bg-cyan/15 border-cyan/30 text-accent-cyan-dark',
    numberText: 'text-accent-cyan-dark',
    countDot: 'bg-accent-cyan-dark',
  },
  coral: {
    borderHover: 'hover:border-coral/55',
    topBar: 'from-coral via-coral/70 to-transparent',
    iconBox: 'bg-coral/15 border-coral/30 text-coral',
    numberText: 'text-coral',
    countDot: 'bg-coral',
  },
  lime: {
    borderHover: 'hover:border-lime/55',
    topBar: 'from-lime via-lime/70 to-transparent',
    iconBox: 'bg-lime/15 border-lime/30 text-lime',
    numberText: 'text-lime',
    countDot: 'bg-lime',
  },
};

const DESKTOP_SPAN_CLASSES = [
  'md:col-span-6 lg:col-span-5',
  'md:col-span-6 lg:col-span-7',
  'md:col-span-6 lg:col-span-5',
  'md:col-span-6 lg:col-span-7',
  'md:col-span-12 lg:col-span-12',
] as const;

export default function Specialties() {
  return (
    <section
      id="skills"
      className="relative w-full bg-dark text-white py-24 md:py-32 lg:py-36 overflow-hidden"
    >
      {/* Subtle controlled ambient gradient on Midnight Blue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[420px] rounded-full blur-3xl"
        style={{
          opacity: 0.14,
          background: 'radial-gradient(circle, #315efb 0%, #7957f5 52%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-[420px] h-[380px] rounded-full blur-3xl"
        style={{
          opacity: 0.1,
          background: 'radial-gradient(circle, #08b9d6 0%, #315efb 58%, transparent 78%)',
        }}
      />

      <div className="section-container relative z-10">
        <SectionHeading
          number="03"
          eyebrow="Technical Expertise"
          title="Tools & Technologies."
          description="Core languages, frameworks, and engineering practices used to design, test, and deliver reliable software systems."
          dark
          accent="cyan"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const customIcon = CUSTOM_GROUP_ICONS[group.iconKey];
            const style = GROUP_ACCENT_STYLES[group.accent];
            const isFullSpan = idx === SKILL_GROUPS.length - 1;
            const spanClass = DESKTOP_SPAN_CLASSES[idx] ?? 'md:col-span-6';

            return (
              <motion.div
                key={group.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={motionConfig.viewport}
                transition={{
                  duration: motionConfig.duration.normal,
                  delay: idx * 0.06,
                  ease: motionConfig.easing,
                }}
                className={`relative overflow-hidden bg-dark-surface border border-dark-border ${style.borderHover} rounded-[22px] p-6 sm:p-8 transition-colors duration-300 flex flex-col justify-between ${spanClass}`}
              >
                {/* Controlled category hairline accent */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${style.topBar} opacity-80`}
                />

                <div
                  className={
                    isFullSpan
                      ? 'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center'
                      : 'flex flex-col flex-1 justify-between'
                  }
                >
                  <div className={isFullSpan ? 'lg:col-span-5 mb-6 lg:mb-0' : ''}>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="flex items-center gap-3.5">
                        {customIcon ? (
                          <div className="w-12 h-12 flex items-center justify-center shrink-0">
                            <Image
                              src={customIcon.src}
                              alt={customIcon.alt}
                              width={48}
                              height={48}
                              className="w-12 h-12 object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
                            />
                          </div>
                        ) : (
                          <div
                            className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${style.iconBox}`}
                          >
                            <GitBranch size={20} strokeWidth={1.85} aria-hidden="true" />
                          </div>
                        )}
                        <span
                          className={`font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${style.numberText}`}
                        >
                          {group.number}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-2 font-mono text-[11px] text-dark-muted">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${isFullSpan ? 'bg-lime' : style.countDot}`}
                          aria-hidden="true"
                        />
                        <span>{group.technologies.length} tools</span>
                      </span>
                    </div>

                    <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.03em] text-white mb-2">
                      {group.title}
                    </h3>
                    <p
                      className={`text-[14px] sm:text-[15px] text-dark-muted leading-[1.6] ${
                        isFullSpan ? '' : 'mb-6'
                      }`}
                    >
                      {group.description}
                    </p>
                  </div>

                  <div
                    className={
                      isFullSpan
                        ? 'lg:col-span-7 pt-5 lg:pt-0 border-t lg:border-t-0 lg:border-l border-dark-border lg:pl-8 flex flex-wrap gap-2.5'
                        : 'pt-5 border-t border-dark-border flex flex-wrap gap-2'
                    }
                  >
                    {group.technologies.map((tech) => (
                      <TechnologyBadge
                        key={tech}
                        name={tech}
                        icon={getTechIcon(tech, true, group.accent)}
                        dark
                        accent={group.accent}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
