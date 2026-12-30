'use client';

import React from 'react';
import {
  Blocks,
  Boxes,
  Bug,
  CheckCircle,
  Cloud,
  Container,
  Cpu,
  Database,
  FileCode2,
  FolderGit2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Server,
  Shield,
  Smartphone,
  Terminal,
  TestTube,
  Workflow,
  Zap,
} from 'lucide-react';
import type { BadgeAccent } from '@/components/ui/TechnologyBadge';

const ICON_COLOR_CLASSES: Record<BadgeAccent, { light: string; dark: string }> = {
  blue: { light: 'text-primary', dark: 'text-accent-blue-dark' },
  violet: { light: 'text-violet', dark: 'text-accent-violet-dark' },
  cyan: { light: 'text-cyan', dark: 'text-accent-cyan-dark' },
  coral: { light: 'text-coral', dark: 'text-coral' },
  lime: { light: 'text-foreground', dark: 'text-lime' },
};

export function getTechIcon(
  name: string,
  dark = true,
  accent: BadgeAccent = 'blue',
): React.ReactNode {
  const normalized = name.toLowerCase().trim();
  const colorClass = dark ? ICON_COLOR_CLASSES[accent].dark : ICON_COLOR_CLASSES[accent].light;
  const iconClass = `w-3.5 h-3.5 ${colorClass} shrink-0`;

  if (normalized === 'java') return <Cpu className={iconClass} aria-hidden="true" />;
  if (normalized === 'c++') return <FileCode2 className={iconClass} aria-hidden="true" />;
  if (normalized === 'oop') return <Blocks className={iconClass} aria-hidden="true" />;
  if (normalized === '.net') return <Server className={iconClass} aria-hidden="true" />;

  if (normalized === 'react native') return <Smartphone className={iconClass} aria-hidden="true" />;
  if (normalized === 'react') return <Globe className={iconClass} aria-hidden="true" />;
  if (normalized === 'typescript') return <FileCode2 className={iconClass} aria-hidden="true" />;
  if (normalized === 'next.js') return <Globe className={iconClass} aria-hidden="true" />;
  if (normalized === 'tailwind' || normalized === 'tailwindcss')
    return <Layers className={iconClass} aria-hidden="true" />;
  if (normalized === 'flutter') return <Smartphone className={iconClass} aria-hidden="true" />;
  if (normalized === 'mobile ui') return <Layers className={iconClass} aria-hidden="true" />;
  if (normalized === 'app publishing') return <Globe className={iconClass} aria-hidden="true" />;

  if (normalized === 'sql') return <Database className={iconClass} aria-hidden="true" />;
  if (normalized === 'nosql') return <Database className={iconClass} aria-hidden="true" />;
  if (normalized === 'mongodb') return <Database className={iconClass} aria-hidden="true" />;
  if (normalized === 'postgresql') return <Database className={iconClass} aria-hidden="true" />;
  if (normalized === 'redis') return <Database className={iconClass} aria-hidden="true" />;

  if (normalized === 'aws') return <Cloud className={iconClass} aria-hidden="true" />;
  if (normalized === 'docker') return <Container className={iconClass} aria-hidden="true" />;
  if (normalized === 'kubernetes') return <Boxes className={iconClass} aria-hidden="true" />;
  if (normalized === 'ci/cd') return <Workflow className={iconClass} aria-hidden="true" />;

  if (normalized === 'git') return <FolderGit2 className={iconClass} aria-hidden="true" />;
  if (normalized === 'github') return <GitBranch className={iconClass} aria-hidden="true" />;
  if (normalized === 'agile') return <Workflow className={iconClass} aria-hidden="true" />;
  if (normalized === 'scrum') return <CheckCircle className={iconClass} aria-hidden="true" />;

  if (normalized === 'jest') return <TestTube className={iconClass} aria-hidden="true" />;
  if (normalized === 'cypress') return <Bug className={iconClass} aria-hidden="true" />;
  if (normalized.includes('unit')) return <CheckCircle className={iconClass} aria-hidden="true" />;
  if (normalized.includes('e2e')) return <CheckCircle className={iconClass} aria-hidden="true" />;

  if (normalized === 'rest') return <Server className={iconClass} aria-hidden="true" />;
  if (normalized === 'graphql') return <Blocks className={iconClass} aria-hidden="true" />;
  if (normalized === 'websockets') return <Zap className={iconClass} aria-hidden="true" />;
  if (normalized === 'microservices') return <Boxes className={iconClass} aria-hidden="true" />;
  if (normalized === 'node.js') return <Server className={iconClass} aria-hidden="true" />;

  if (normalized === 'oauth') return <KeyRound className={iconClass} aria-hidden="true" />;
  if (normalized === 'jwt') return <KeyRound className={iconClass} aria-hidden="true" />;
  if (normalized === 'cryptography') return <Lock className={iconClass} aria-hidden="true" />;
  if (normalized === 'owasp') return <Shield className={iconClass} aria-hidden="true" />;

  return <Terminal className={iconClass} aria-hidden="true" />;
}
