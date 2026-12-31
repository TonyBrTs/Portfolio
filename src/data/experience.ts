export interface IdentityPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  evidence: string;
  accent: 'electric' | 'violet' | 'cyan';
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  category: 'Experience' | 'Education' | 'Training';
  summary: string;
}

export const IDENTITY_PILLARS: IdentityPillar[] = [
  {
    id: 'computer-science',
    index: '01',
    title: 'Computer Science',
    subtitle: 'Systems architecture & full-stack engineering',
    description:
      'Computer Science graduate from the University of Costa Rica focused on modular system design, clean RESTful APIs, relational data modeling, and maintainable frontend engineering.',
    evidence: 'B.Sc. Computer Science (UCR) · Sistema SAC & ECCI Sistema de Selección',
    accent: 'electric',
  },
  {
    id: 'fintech',
    index: '02',
    title: 'Fintech',
    subtitle: 'Financial domain fluency & transactional precision',
    description:
      'Backed by a technical diploma in Accounting and Finance, translating ledger rules, multi-currency workflows, and business reporting into dependable digital products.',
    evidence: 'Technical Accounting & Finance · FinTrack Personal Finance Platform',
    accent: 'violet',
  },
  {
    id: 'qa-automation',
    index: '03',
    title: 'QA Automation',
    subtitle: 'Software reliability & automated verification',
    description:
      'Applying structured unit, integration, and end-to-end testing alongside workflow automation so critical applications remain predictable under real operational load.',
    evidence: 'Functional QA Protocols · Automated Testing & Workflow Validation',
    accent: 'cyan',
  },
];

export const ENGINEERING_TIMELINE: TimelineEntry[] = [
  {
    period: 'Aug 2025 - Dec 2025',
    role: 'Full-Stack Developer & QA',
    organization: 'Escuela de Matemática UCR (Sistema SAC)',
    location: 'San Pedro, Costa Rica',
    category: 'Experience',
    summary:
      'Built a scalable institutional platform with secure RESTful APIs, Agile delivery cycles, and structured functional QA protocols to safeguard system stability.',
  },
  {
    period: 'Aug 2025 - Dec 2025',
    role: 'Full-Stack Developer',
    organization: 'ECCI UCR (Sistema de Selección)',
    location: 'San Pedro, Costa Rica',
    category: 'Experience',
    summary:
      'Streamlined administrative operations through automated assignment algorithms, dynamic data visualization views, unit testing, and resilient error handling.',
  },
  {
    period: 'Jan 2025 - Jun 2025',
    role: 'Full-Stack Developer (.NET)',
    organization: 'Hotel Reservation & Management System',
    location: 'Academic Project · UCR',
    category: 'Experience',
    summary:
      'Engineered an end-to-end .NET booking platform with transactional room availability constraints, real-time inventory tracking, and relational guest reporting.',
  },
  {
    period: '2021 - Dec 2025',
    role: 'B.Sc. in Computer Science',
    organization: 'Universidad de Costa Rica (UCR)',
    location: 'San Pedro, Costa Rica',
    category: 'Education',
    summary:
      'Core foundations in algorithms, software engineering, databases, distributed architectures, and secure application development.',
  },
  {
    period: '2017 - 2020',
    role: 'Technical Diploma in Accounting & Finance',
    organization: 'CTP Bolívar de Grecia',
    location: 'Grecia, Costa Rica',
    category: 'Education',
    summary:
      'Formal training in accounting principles, financial analysis, and business operations bridging software architecture with real financial workflows.',
  },
  {
    period: '2024 - Present',
    role: 'SQL for Data Science & Advanced English',
    organization: 'IBM · FUNDATEC (TEC)',
    location: 'Costa Rica',
    category: 'Training',
    summary:
      'Completed Databases and SQL for Data Science (IBM, 2024) and currently advancing in the Upper-Advanced English Program at FUNDATEC - TEC.',
  },
];

export const PROFILE_COORDINATES = [
  { label: 'Location', value: 'San Pedro, Costa Rica' },
  { label: 'Education', value: 'Computer Science · UCR' },
  { label: 'Dual Background', value: 'Software & Finance' },
  { label: 'Languages', value: 'Spanish (Native) / English (B1+)' },
] as const;
