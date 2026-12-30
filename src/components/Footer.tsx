'use client';

import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';

interface FooterProps {
  nombre: string;
}

export default function Footer({ nombre }: FooterProps) {
  return (
    <footer id="footer" className="relative z-10 border-t border-dark-border bg-dark/90">
      <div className="section-container py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
          <span className="text-[14px] font-semibold tracking-[-0.03em] text-white">
            {nombre}
            <span className="text-accent-blue-dark">.</span>
          </span>
          <span className="hidden sm:inline text-dark-border" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[12px] text-dark-muted">
            © {new Date().getFullYear()} · Engineered with precision.
          </span>
        </div>

        <div className="flex items-center gap-6 text-[13px] font-medium text-dark-muted">
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-200"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer inline-flex items-center gap-1.5 text-accent-cyan-dark hover:text-white transition-colors duration-200"
          >
            <span>Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
