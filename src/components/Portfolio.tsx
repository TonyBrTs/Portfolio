'use client';

import ProjectCard from '@/components/ui/ProjectCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { PROJECTS_DATA } from '@/data/projects';

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="w-full editorial-canvas text-foreground py-24 md:py-32 lg:py-36"
    >
      <div className="section-container">
        <SectionHeading
          number="04"
          eyebrow="Selected Works"
          title="Ideas into digital experiences."
          description="Projects combining software architecture, problem-solving, and thoughtful interface design."
          accent="blue"
          className="mb-14 lg:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={idx === 0 || Boolean(project.featured)}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
