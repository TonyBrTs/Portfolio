'use client';

import React from 'react';
import {
  Code2,
  Database,
  Layers,
  Cloud,
  GitBranch,
  TestTube,
  Smartphone,
  Shield,
  Blocks,
  Cpu,
  Server,
  FileCode2,
  Terminal,
  Globe,
  Flame,
  Workflow,
  CheckCircle,
  Bug,
  Container,
  FolderGit2,
  KeyRound,
  Lock,
  Boxes
} from 'lucide-react';

interface TechItem {
  name: string;
  icon: React.ReactNode;
}

export function getTechIcon(name: string): React.ReactNode {
  const normalized = name.toLowerCase().trim();

  // Languages & Core
  if (normalized === 'java') return <Cpu className="w-3.5 h-3.5 text-orange-400" />;
  if (normalized === 'c++') return <FileCode2 className="w-3.5 h-3.5 text-blue-400" />;
  if (normalized === 'oop') return <Blocks className="w-3.5 h-3.5 text-purple-400" />;
  if (normalized === '.net') return <Server className="w-3.5 h-3.5 text-indigo-400" />;

  // Frontend & Mobile
  if (normalized === 'react native') return <Smartphone className="w-3.5 h-3.5 text-cyan-400" />;
  if (normalized === 'react') return <Globe className="w-3.5 h-3.5 text-sky-400" />;
  if (normalized === 'typescript') return <FileCode2 className="w-3.5 h-3.5 text-blue-400" />;
  if (normalized === 'next.js') return <Globe className="w-3.5 h-3.5 text-white" />;
  if (normalized === 'tailwind') return <Flame className="w-3.5 h-3.5 text-teal-400" />;
  if (normalized === 'flutter') return <Smartphone className="w-3.5 h-3.5 text-sky-400" />;
  if (normalized === 'mobile ui') return <Layers className="w-3.5 h-3.5 text-pink-400" />;
  if (normalized === 'app publishing') return <Globe className="w-3.5 h-3.5 text-emerald-400" />;

  // Databases & Backend
  if (normalized === 'sql') return <Database className="w-3.5 h-3.5 text-amber-400" />;
  if (normalized === 'nosql') return <Database className="w-3.5 h-3.5 text-emerald-400" />;
  if (normalized === 'mongodb') return <Database className="w-3.5 h-3.5 text-green-500" />;
  if (normalized === 'postgresql') return <Database className="w-3.5 h-3.5 text-blue-400" />;

  // Cloud & DevOps
  if (normalized === 'aws') return <Cloud className="w-3.5 h-3.5 text-amber-500" />;
  if (normalized === 'docker') return <Container className="w-3.5 h-3.5 text-sky-400" />;
  if (normalized === 'kubernetes') return <Boxes className="w-3.5 h-3.5 text-blue-500" />;
  if (normalized === 'ci/cd') return <Workflow className="w-3.5 h-3.5 text-emerald-400" />;

  // Version Control & Agile
  if (normalized === 'git') return <FolderGit2 className="w-3.5 h-3.5 text-orange-500" />;
  if (normalized === 'github') return <GitBranch className="w-3.5 h-3.5 text-purple-300" />;
  if (normalized === 'agile') return <Workflow className="w-3.5 h-3.5 text-blue-400" />;
  if (normalized === 'scrum') return <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />;

  // Testing & QA
  if (normalized === 'jest') return <TestTube className="w-3.5 h-3.5 text-red-400" />;
  if (normalized === 'cypress') return <Bug className="w-3.5 h-3.5 text-emerald-400" />;
  if (normalized.includes('unit')) return <CheckCircle className="w-3.5 h-3.5 text-teal-400" />;
  if (normalized.includes('e2e')) return <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />;

  // API Architecture
  if (normalized === 'rest') return <Server className="w-3.5 h-3.5 text-indigo-300" />;
  if (normalized === 'graphql') return <Blocks className="w-3.5 h-3.5 text-pink-400" />;
  if (normalized === 'websockets') return <Workflow className="w-3.5 h-3.5 text-yellow-400" />;
  if (normalized === 'microservices') return <Boxes className="w-3.5 h-3.5 text-purple-400" />;

  // Security
  if (normalized === 'oauth') return <KeyRound className="w-3.5 h-3.5 text-yellow-400" />;
  if (normalized === 'jwt') return <KeyRound className="w-3.5 h-3.5 text-amber-400" />;
  if (normalized === 'cryptography') return <Lock className="w-3.5 h-3.5 text-cyan-400" />;
  if (normalized === 'owasp') return <Shield className="w-3.5 h-3.5 text-emerald-400" />;

  return <Terminal className="w-3.5 h-3.5 text-slate-400" />;
}
