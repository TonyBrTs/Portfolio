'use client';

import React from 'react';
import {
  Blocks,
  Boxes,
  Bug,
  CheckCircle2,
  Cloud,
  Code2,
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
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
} from 'lucide-react';

export function getTechIcon(name: string, className = 'w-3.5 h-3.5 text-electric-bright shrink-0'): React.ReactNode {
  const n = name.toLowerCase().trim();

  if (n.includes('react native') || n === 'flutter') return <Smartphone className={className} aria-hidden="true" />;
  if (n.includes('react') || n.includes('next')) return <Globe className={className} aria-hidden="true" />;
  if (n.includes('three')) return <Boxes className={className} aria-hidden="true" />;
  if (n.includes('typescript') || n.includes('javascript') || n === 'c++' || n === 'c#')
    return <FileCode2 className={className} aria-hidden="true" />;
  if (n.includes('tailwind') || n === 'css' || n === 'html') return <Layers className={className} aria-hidden="true" />;

  if (n.includes('go') || n === 'java' || n === 'python') return <Cpu className={className} aria-hidden="true" />;
  if (n.includes('node') || n.includes('express') || n.includes('fastify') || n.includes('.net') || n.includes('rest'))
    return <Server className={className} aria-hidden="true" />;
  if (n.includes('websocket')) return <Radio className={className} aria-hidden="true" />;
  if (n.includes('graphql') || n === 'oop') return <Blocks className={className} aria-hidden="true" />;
  if (n.includes('gemini')) return <Sparkles className={className} aria-hidden="true" />;

  if (
    n.includes('postgres') ||
    n.includes('sql') ||
    n.includes('mongo') ||
    n.includes('snowflake') ||
    n.includes('supabase') ||
    n.includes('redis')
  ) {
    return <Database className={className} aria-hidden="true" />;
  }

  if (n.includes('jest') || n.includes('vitest')) return <TestTube2 className={className} aria-hidden="true" />;
  if (n.includes('cypress')) return <Bug className={className} aria-hidden="true" />;
  if (n.includes('test') || n.includes('qa') || n.includes('zod'))
    return <CheckCircle2 className={className} aria-hidden="true" />;
  if (n.includes('oauth') || n.includes('jwt')) return <KeyRound className={className} aria-hidden="true" />;
  if (n.includes('owasp')) return <ShieldCheck className={className} aria-hidden="true" />;
  if (n.includes('security')) return <Lock className={className} aria-hidden="true" />;

  if (n === 'git') return <FolderGit2 className={className} aria-hidden="true" />;
  if (n === 'github') return <GitBranch className={className} aria-hidden="true" />;
  if (n.includes('docker')) return <Container className={className} aria-hidden="true" />;
  if (n.includes('kubernetes')) return <Boxes className={className} aria-hidden="true" />;
  if (n.includes('aws') || n.includes('vercel')) return <Cloud className={className} aria-hidden="true" />;
  if (n.includes('ci/cd') || n.includes('agile') || n.includes('scrum'))
    return <Workflow className={className} aria-hidden="true" />;

  if (n.includes('code')) return <Code2 className={className} aria-hidden="true" />;
  return <Terminal className={className} aria-hidden="true" />;
}
