'use client';

import { useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO } from '@/data/navigation';

interface FooterProps {
  nombre?: string;
}

export default function Footer({ nombre = CONTACT_INFO.name }: FooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-border-subtle bg-navy/45 backdrop-blur-sm"
    >
      <div className="section-container py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-[14px] font-semibold tracking-[-0.02em] text-soft-white">
            {nombre}
            <span className="text-electric-bright">.</span>
          </span>
          <span className="text-border-subtle" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[12px] text-muted-slate">
            © {currentYear}
          </span>
          <span className="text-border-subtle" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[12px] text-muted-slate">
            {CONTACT_INFO.location}
          </span>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-muted-slate"
        >
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-soft-white transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-soft-white transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-soft-white transition-colors duration-200"
          >
            Email
          </a>
          <button
            type="button"
            onClick={handleBackToTop}
            className="cursor-pointer min-h-[44px] md:min-h-0 inline-flex items-center gap-1.5 text-cyan hover:text-soft-white transition-colors duration-200"
          >
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  );
}
