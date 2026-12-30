export type ProjectAccent = 'blue' | 'violet' | 'cyan';

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  accent?: ProjectAccent;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    number: '01',
    title: 'E-Commerce Enterprise SaaS Platform',
    description:
      'High-performance multi-tenant e-commerce platform with real-time analytics, automated inventory syncing, and customizable store fronts.',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'PostgreSQL', 'Stripe'],
    image: '/project-1.png',
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: true,
    accent: 'blue',
  },
  {
    id: '2',
    number: '02',
    title: 'AI Workflow Automation Studio',
    description:
      'Intuitive drag-and-drop workflow canvas powered by LLMs for automated document processing and intelligent business automation.',
    technologies: ['React', 'Node.js', 'OpenAI API', 'Framer Motion', 'Zustand'],
    image: '/project-2.png',
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: false,
    accent: 'violet',
  },
  {
    id: '3',
    number: '03',
    title: 'Real-Time Cloud Analytics Dashboard',
    description:
      'Comprehensive monitoring dashboard rendering live metrics, latency tracking, and server health alerts with sub-second responsiveness.',
    technologies: ['Next.js', 'Recharts', 'WebSockets', 'TailwindCSS', 'Redis'],
    image: '/project-3.png',
    github: 'https://github.com',
    demo: 'https://example.com',
    featured: false,
    accent: 'cyan',
  },
];
