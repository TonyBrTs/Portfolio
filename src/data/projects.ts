export type ProjectAccent = 'electric' | 'violet' | 'cyan';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  domainLabel: string;
  githubUrl: string;
  liveUrl?: string;
  accent: ProjectAccent;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'fintrack',
    number: '01',
    name: 'FinTrack',
    category: 'Fintech & Personal Finance Platform',
    year: '2026',
    tagline: 'Clean-architecture personal finance system with Go, PostgreSQL RLS, and Gemini insights.',
    overview:
      'A full-stack financial management and analytics platform engineered to bring real-time visibility to income, expenses, recurring obligations, savings goals, and multi-currency balances.',
    problem:
      'Personal finance trackers frequently blend UI logic with persistence and lack strict data isolation, multi-currency conversion, or exportable accounting records.',
    solution:
      'Decoupled a Go (Gin) backend structured around SOLID and Clean Architecture from a Next.js 16 React 19 PWA frontend, pairing Supabase Auth (Email + Google OAuth 2.0) with PostgreSQL Row-Level Security and Google Gemini financial recommendations.',
    architecture:
      '4-layer Go backend (Handlers, Services, Repositories, Models) + Next.js App Router PWA + Supabase PostgreSQL RLS + Gemini AI Insights API.',
    features: [
      'Real-time financial dashboard with consolidated balance, savings rate, and category breakdowns',
      'Multi-currency support across USD, EUR, GBP, and Costa Rican Colon (CRC) plus ES/EN localization',
      'Referential integrity protection on custom categories, recurring expenses, and savings goals',
      'Branded PDF statements, Excel (.xlsx), and CSV accounting exports',
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Go (Gin)',
      'PostgreSQL',
      'Supabase Auth',
      'Gemini AI',
      'Tailwind CSS',
    ],
    image: '/assets/images/projects/fintrack.png',
    imageAlt:
      'FinTrack live financial dashboard displaying consolidated balance, income, expenses, savings goals, and category analytics',
    domainLabel: 'fintrack-six-opal.vercel.app',
    githubUrl: 'https://github.com/TonyBrTs/Fintrack',
    liveUrl: 'https://fintrack-six-opal.vercel.app',
    accent: 'electric',
  },
  {
    id: 'omnistock',
    number: '02',
    name: 'OmniStock',
    category: 'Retail Inventory & FEFO Operations',
    year: '2026',
    tagline: 'Supermarket perishable inventory engine enforcing First-Expired-First-Out dispatch and POS expiry locks.',
    overview:
      'An operational inventory and point-of-sale control platform built for supermarkets and perishable retail, combining automated batch rotation with immutable Kardex accounting.',
    problem:
      'Manual batch tracking in grocery retail causes silent stock expiration, inconsistent margins, and accidental sale of expired items at checkout.',
    solution:
      'Implemented an automated FEFO dispatch engine and POS checkout validator that immediately blocks expired lots, routes them into categorized shrinkage reports, and records every stock movement in a continuous Kardex ledger.',
    architecture:
      'Next.js 16 App Router (Turbopack) + TypeScript + Zod runtime validation + Relational PostgreSQL DDL with B-Tree and FEFO indexing.',
    features: [
      'Automated FEFO batch prioritization selecting the nearest valid expiration lot on every sale',
      'Preventive POS checkout blocking for expired merchandise with guided shrinkage logging',
      'Immutable Kardex movement ledger tracking supplier receipts, POS sales, and shrinkage audits',
      'Shelf price-tag generator supporting EAN-13 barcodes, scale PLU codes, and CSV financial valuation exports',
    ],
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'PostgreSQL',
      'Zod',
      'Tailwind CSS',
      'REST APIs',
    ],
    image: '/assets/images/projects/omnistock.png',
    imageAlt:
      'OmniStock live inventory control dashboard showing stock KPI cards, batch expiration dates, and FEFO product table',
    domainLabel: 'omnistock-one.vercel.app',
    githubUrl: 'https://github.com/TonyBrTs/omnistock',
    liveUrl: 'https://omnistock-one.vercel.app',
    accent: 'cyan',
  },
  {
    id: 'palco',
    number: '03',
    name: 'Palco',
    category: '3D Cinema Showtimes & Live Seat Booking',
    year: '2026',
    tagline: 'Interactive cinema showtime timeline transitioning into a real-time WebSocket 3D auditorium seat selector.',
    overview:
      'A monorepo cinema ticketing platform uniting an editorial showtime schedule with an interactive Three.js 3D auditorium, live seat-hold synchronization, and QR ticket issuance.',
    problem:
      'Traditional cinema booking flows hide real auditorium sightlines behind flat seat grids and suffer from race conditions when multiple customers select the same seats concurrently.',
    solution:
      'Engineered a TypeScript workspaces monorepo with a Fastify + WebSocket backend backed by SQLite for live seat locking, paired with a React 19 + React Three Fiber 3D theater room and instant QR ticket generation.',
    architecture:
      'npm Workspaces Monorepo (@palco/shared, @palco/server Fastify + ws + SQLite, @palco/web React 19 + Vite + Three.js / R3F + Vitest).',
    features: [
      'Editorial daily timeline comparing showtimes, formats (IMAX, 2D), room occupancy, and ticket pricing',
      'Interactive 3D auditorium built with Three.js and React Three Fiber alongside a 2D accessible seat plan',
      'Real-time WebSocket seat availability synchronization preventing double-booking conflicts',
      'Digital QR code ticket generation and lookup verified with automated Vitest suites',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'Fastify',
      'WebSockets',
      'SQLite',
      'Vitest',
    ],
    image: '/assets/images/projects/palco.png',
    imageAlt:
      'Palco cinema web application showing daily movie showtimes schedule, format filters, and interactive booking flow',
    domainLabel: 'github.com/TonyBrTs/palco',
    githubUrl: 'https://github.com/TonyBrTs/palco',
    accent: 'violet',
  },
  {
    id: 'bobcats',
    number: '04',
    name: 'Bobcats Ecommerce',
    category: 'Outdoor Gear Multi-Service Storefront',
    year: '2026',
    tagline: 'Monorepo outdoor adventure commerce platform with Express API, MongoDB Atlas, and dedicated payment microservice.',
    overview:
      'A responsive e-commerce storefront specialized in hiking and outdoor gear across Costa Rica, featuring dynamic product variant logic, authenticated user favorites, and decoupled checkout processing.',
    problem:
      'Monolithic retail storefronts tightly couple storefront rendering, catalog authentication, and payment processing, creating scaling and security risks.',
    solution:
      'Structured a multi-service monorepo separating the Next.js 16 storefront from a hardened Node.js + Express REST API on MongoDB Atlas and an independent payment microservice with JWT auth, rate limiting, and structured logging.',
    architecture:
      'Next.js 16 Frontend (Vercel) + Node.js / Express REST API (Render) + MongoDB Atlas + Isolated Payment API Microservice.',
    features: [
      'Dynamic product detail selection adapting size and color requirements per item category',
      'JWT authentication, bcryptjs password hashing, express-rate-limit protection, and Winston logging',
      'Hydration-safe light and dark theme engine with slide-over cart and wishlist drawers',
      'Environment-aware configuration seamlessly bridging local development and cloud deployment',
    ],
    technologies: [
      'Next.js 16',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB Atlas',
      'JWT',
      'Tailwind CSS',
    ],
    image: '/assets/images/projects/bobcats.png',
    imageAlt:
      'Bobcats Ecommerce live storefront displaying Costa Rica outdoor adventure hero banner, navigation, and service highlights',
    domainLabel: 'bobcats-ecommerce.vercel.app',
    githubUrl: 'https://github.com/TonyBrTs/Bobcats-Ecommerce',
    liveUrl: 'https://bobcats-ecommerce.vercel.app',
    accent: 'electric',
  },
];
