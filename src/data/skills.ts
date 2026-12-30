import type { BadgeAccent } from '@/components/ui/TechnologyBadge';

export type SkillIconKey = 'frontend' | 'backend' | 'database' | 'quality' | 'workflow';

export interface SkillGroup {
  number: string;
  title: string;
  description: string;
  iconKey: SkillIconKey;
  accent: BadgeAccent;
  technologies: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Accessible, responsive web and mobile interfaces engineered for clarity and speed.',
    iconKey: 'frontend',
    accent: 'blue',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'React Native', 'Flutter'],
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Scalable server-side systems, clean architecture, and reliable API integrations.',
    iconKey: 'backend',
    accent: 'violet',
    technologies: ['Java', 'C++', '.NET', 'OOP', 'REST', 'GraphQL', 'WebSockets', 'Microservices'],
  },
  {
    number: '03',
    title: 'Database & Data',
    description: 'Relational and document data modeling focused on integrity and query performance.',
    iconKey: 'database',
    accent: 'cyan',
    technologies: ['SQL', 'PostgreSQL', 'NoSQL', 'MongoDB'],
  },
  {
    number: '04',
    title: 'Quality & Testing',
    description: 'Automated test coverage and security standards to safeguard production systems.',
    iconKey: 'quality',
    accent: 'coral',
    technologies: ['Jest', 'Cypress', 'Unit Testing', 'E2E Testing', 'OAuth', 'JWT', 'OWASP'],
  },
  {
    number: '05',
    title: 'Tools & Workflow',
    description: 'Cloud infrastructure, containerized deployments, and collaborative delivery practices.',
    iconKey: 'workflow',
    accent: 'blue',
    technologies: ['Git', 'GitHub', 'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Agile', 'Scrum'],
  },
];
