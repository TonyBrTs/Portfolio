export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Enterprise SaaS Platform',
    description:
      'High-performance multi-tenant e-commerce platform with real-time analytics, automated inventory syncing, and customizable store fronts.',
    tags: ['Next.js', 'TypeScript', 'TailwindCSS', 'PostgreSQL', 'Stripe'],
    image: '/project-1.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 2,
    title: 'AI Workflow Automation Studio',
    description:
      'Intuitive drag-and-drop workflow canvas powered by LLMs for automated document processing and intelligent business automation.',
    tags: ['React', 'Node.js', 'OpenAI API', 'Framer Motion', 'Zustand'],
    image: '/project-2.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 3,
    title: 'Real-Time Cloud Analytics Dashboard',
    description:
      'Comprehensive monitoring dashboard rendering live metrics, latency tracking, and server health alerts with sub-second responsiveness.',
    tags: ['Next.js', 'Recharts', 'WebSockets', 'TailwindCSS', 'Redis'],
    image: '/project-3.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
  },
];
