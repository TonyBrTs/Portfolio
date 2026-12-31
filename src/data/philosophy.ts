export interface PhilosophyStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string[];
  accent: 'electric' | 'violet' | 'cyan';
}

export const PHILOSOPHY_STAGES: PhilosophyStage[] = [
  {
    id: 'discover',
    step: '01',
    title: 'DISCOVER',
    summary: 'Understanding the problem and requirements.',
    detail:
      'Start by mapping business rules, user bottlenecks, and operational constraints before writing a single line of code. Financial and domain clarity prevents expensive rewrites later.',
    deliverables: ['Problem framing', 'Domain & user flows', 'Technical constraints'],
    accent: 'electric',
  },
  {
    id: 'architect',
    step: '02',
    title: 'ARCHITECT',
    summary: 'Designing systems and technical solutions.',
    detail:
      'Define clean module boundaries, relational data models, security policies, and API contracts so each layer can evolve independently without fragile coupling.',
    deliverables: ['Clean Architecture boundaries', 'Schema & API contracts', 'Security model'],
    accent: 'violet',
  },
  {
    id: 'build',
    step: '03',
    title: 'BUILD',
    summary: 'Developing reliable applications.',
    detail:
      'Translate architecture into type-safe frontend interfaces and resilient backend services with crisp visual hierarchy, intentional motion, and clear error states.',
    deliverables: ['Type-safe full-stack code', 'Accessible UI systems', 'Transactional logic'],
    accent: 'cyan',
  },
  {
    id: 'test',
    step: '04',
    title: 'TEST',
    summary: 'Validating behavior and software quality.',
    detail:
      'Verify business logic and user journeys through unit, integration, functional, and end-to-end tests so edge cases are caught before they reach production.',
    deliverables: ['Unit & integration suites', 'E2E & QA protocols', 'Accessibility & responsive audit'],
    accent: 'electric',
  },
  {
    id: 'deploy',
    step: '05',
    title: 'DEPLOY',
    summary: 'Delivering and maintaining products.',
    detail:
      'Ship through repeatable build pipelines, observe runtime behavior, optimize Core Web Vitals, and iterate based on real usage rather than assumptions.',
    deliverables: ['CI/CD & cloud rollout', 'Performance verification', 'Continuous maintenance'],
    accent: 'violet',
  },
];
