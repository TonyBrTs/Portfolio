'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import Image from 'next/image';
import TechnologyBadge from '@/components/ui/TechnologyBadge';
import { Project, ProjectAccent } from '@/data/projects';
import { motionConfig } from '@/lib/motionConfig';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index: number;
}

const CARD_THEME: Record<
  ProjectAccent,
  {
    surface: string;
    stage: string;
    pill: string;
    label: string;
    titleHover: string;
    link: string;
    divider: string;
    dot: string;
  }
> = {
  blue: {
    surface: 'bg-surface border-border-light hover:border-primary/60',
    stage: 'bg-gradient-to-br from-[#E7EEFF] via-[#EFF3FF] to-[#E6F8FC]',
    pill: 'bg-primary text-white border-primary',
    label: 'text-primary',
    titleHover: 'group-hover:text-primary',
    link: 'text-primary hover:text-primary-hover',
    divider: 'border-border-light',
    dot: 'bg-primary/50',
  },
  violet: {
    surface: 'bg-[#F8F6FF] border-violet/20 hover:border-violet/60',
    stage: 'bg-gradient-to-br from-[#EFEAFF] via-[#F4F0FF] to-[#E8EEFF]',
    pill: 'bg-violet text-white border-violet',
    label: 'text-violet',
    titleHover: 'group-hover:text-violet',
    link: 'text-violet hover:text-primary',
    divider: 'border-violet/15',
    dot: 'bg-violet/50',
  },
  cyan: {
    surface: 'bg-[#F1FAFC] border-cyan/25 hover:border-cyan/65',
    stage: 'bg-gradient-to-br from-[#E4F7FC] via-[#ECF9FC] to-[#EEF2FF]',
    pill: 'bg-cyan text-white border-cyan',
    label: 'text-[#068DA3]',
    titleHover: 'group-hover:text-[#068DA3]',
    link: 'text-[#068DA3] hover:text-primary',
    divider: 'border-cyan/20',
    dot: 'bg-cyan/60',
  },
};

export default function ProjectCard({ project, featured = false, index }: ProjectCardProps) {
  const accent: ProjectAccent =
    project.accent ?? (featured ? 'blue' : index % 2 === 1 ? 'violet' : 'cyan');
  const theme = CARD_THEME[accent];

  // Editorial asymmetric spans for secondary projects on desktop (7 / 5) while 6 / 6 on tablet
  const spanClass = featured
    ? 'md:col-span-12'
    : index % 2 === 1
      ? 'md:col-span-6 lg:col-span-7'
      : 'md:col-span-6 lg:col-span-5';

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionConfig.viewport}
      transition={{
        duration: motionConfig.duration.normal,
        delay: index * 0.08,
        ease: motionConfig.easing,
      }}
      className={`group rounded-[22px] border overflow-hidden transition-all duration-300 shadow-[0_10px_28px_rgba(21,23,29,0.045)] hover:shadow-[0_16px_36px_rgba(21,23,29,0.08)] flex flex-col justify-between ${theme.surface} ${spanClass}`}
    >
      {/* Tinted editorial image stage (badge sits cleanly above screenshot without overlapping content) */}
      <div className={`relative w-full px-3 sm:px-4 pt-3 pb-0 ${theme.stage}`}>
        <div className="flex items-center justify-between gap-3 mb-2.5 px-1">
          <span
            className={`font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] px-3 py-1 rounded-full border shadow-xs ${theme.pill}`}
          >
            {project.number}
            {featured ? ' · Featured' : ''}
          </span>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
            <span className="w-1.5 h-1.5 rounded-full bg-foreground/15" />
            <span className="w-1.5 h-1.5 rounded-full bg-foreground/15" />
          </div>
        </div>

        <div
          className={`relative w-full overflow-hidden rounded-t-[16px] border border-b-0 border-foreground/8 bg-surface shadow-xs ${
            featured ? 'aspect-[16/10] sm:aspect-[16/8]' : 'aspect-[5/4] lg:aspect-auto lg:h-[310px]'
          }`}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes={
              featured
                ? '(max-width: 768px) 100vw, 1280px'
                : index % 2 === 1
                  ? '(max-width: 768px) 100vw, 720px'
                  : '(max-width: 768px) 100vw, 520px'
            }
            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            priority={featured}
          />
        </div>
      </div>

      {/* Card body */}
      <div
        className={`p-6 sm:p-7 flex-1 flex flex-col justify-between border-t ${theme.divider} ${
          featured ? 'lg:p-9' : ''
        }`}
      >
        <div
          className={
            featured
              ? 'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start'
              : 'flex flex-col flex-1 justify-between'
          }
        >
          <div className={featured ? 'lg:col-span-7' : ''}>
            <div className="flex items-center gap-2.5 mb-2">
              <span
                className={`font-mono text-[11px] font-medium tracking-[0.14em] ${theme.label}`}
              >
                PROJECT {project.number}
              </span>
            </div>
            <h3
              className={`font-semibold tracking-[-0.03em] leading-[1.15] text-foreground transition-colors duration-200 mb-3 ${theme.titleHover} ${
                featured ? 'text-[24px] sm:text-[28px]' : 'text-[20px] sm:text-[23px]'
              }`}
            >
              {project.title}
            </h3>
            <p
              className={`text-muted text-[14px] sm:text-[15px] leading-[1.65] ${
                featured ? 'mb-6 lg:mb-0 max-w-2xl' : 'mb-6'
              }`}
            >
              {project.description}
            </p>
          </div>

          <div
            className={featured ? 'lg:col-span-5 flex flex-col justify-between lg:h-full' : ''}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <TechnologyBadge key={tech} name={tech} accent={accent} />
              ))}
            </div>

            <div className={`flex items-center gap-6 pt-4 border-t ${theme.divider}`}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-muted hover:text-foreground transition-colors duration-200"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>Repository</span>
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${project.title}`}
                  className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-200 group/link ${theme.link}`}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
