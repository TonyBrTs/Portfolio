export type ArsenalAccent = 'electric' | 'violet' | 'cyan';

export interface ArsenalCategory {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  accent: ArsenalAccent;
  accentHex: string;
  summary: string;
  focusDetail: string;
  technologies: string[];
  /** Node angle in degrees around the central orbital nucleus */
  orbitAngle: number;
}

export const ARSENAL_CATEGORIES: ArsenalCategory[] = [
  {
    id: 'frontend',
    code: 'SYS-01',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    accent: 'electric',
    accentHex: '#477BFF',
    summary:
      'Component architectures engineered for crisp responsiveness, semantic accessibility, and smooth real-time interaction across web and mobile.',
    focusDetail:
      'Applied across FinTrack, OmniStock, Palco (Three.js 3D seat views), and Bobcats Ecommerce.',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Three.js',
      'React Native',
      'Flutter',
    ],
    orbitAngle: -90,
  },
  {
    id: 'backend',
    code: 'SYS-02',
    label: 'Backend Development',
    shortLabel: 'Backend',
    accent: 'violet',
    accentHex: '#9565FF',
    summary:
      'Clean-architecture services, transactional business rules, and resilient API contracts built for predictable production throughput.',
    focusDetail:
      'Includes Go (Gin) Clean Architecture, Node.js/Express & Fastify APIs, .NET reservation workflows, and WebSockets.',
    technologies: [
      'Go (Gin)',
      'Node.js',
      'Express',
      'Fastify',
      '.NET',
      'C#',
      'Java',
      'Python',
      'REST APIs',
      'WebSockets',
      'GraphQL',
    ],
    orbitAngle: -18,
  },
  {
    id: 'database',
    code: 'SYS-03',
    label: 'Database & Data',
    shortLabel: 'Data',
    accent: 'cyan',
    accentHex: '#55E6FF',
    summary:
      'Relational integrity, multi-tenant Row-Level Security, immutable audit ledgers, and analytical SQL querying for financial and inventory domains.',
    focusDetail:
      'PostgreSQL schemas with FEFO indexing, Supabase RLS policies, SQL Server, MongoDB Atlas, SQLite, and Snowflake.',
    technologies: [
      'PostgreSQL',
      'SQL Server',
      'MongoDB',
      'SQLite',
      'Snowflake',
      'Supabase',
      'SQL',
    ],
    orbitAngle: 54,
  },
  {
    id: 'quality',
    code: 'SYS-04',
    label: 'Quality Engineering',
    shortLabel: 'Quality',
    accent: 'electric',
    accentHex: '#477BFF',
    summary:
      'Verification built into the development lifecycle through unit, integration, functional, and end-to-end suites paired with secure auth practices.',
    focusDetail:
      'Hands-on QA ownership in UCR Sistema SAC, automated Vitest & Go service tests, plus JWT/OAuth 2.0 and OWASP standards.',
    technologies: [
      'Jest',
      'Cypress',
      'Vitest',
      'Unit Testing',
      'E2E Testing',
      'QA Automation',
      'OAuth 2.0',
      'JWT',
      'OWASP',
    ],
    orbitAngle: 126,
  },
  {
    id: 'infrastructure',
    code: 'SYS-05',
    label: 'Tools & Infrastructure',
    shortLabel: 'Infra',
    accent: 'violet',
    accentHex: '#9565FF',
    summary:
      'Reproducible environments, version-controlled delivery pipelines, and cloud deployments built for maintainable team collaboration.',
    focusDetail:
      'Production deployments across Vercel, Render, and Supabase alongside Docker containerization and Agile Scrum execution.',
    technologies: [
      'Git',
      'GitHub',
      'Docker',
      'Kubernetes',
      'AWS',
      'CI/CD',
      'Vercel',
      'Agile / Scrum',
    ],
    orbitAngle: 198,
  },
];
