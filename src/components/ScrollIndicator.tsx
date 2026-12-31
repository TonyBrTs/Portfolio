'use client';

import { useReducedMotion } from 'framer-motion';
import { NAV_LINKS } from '@/data/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';

export default function ScrollIndicator() {
  const { activeSection } = useActiveSection();
  const prefersReducedMotion = useReducedMotion();

  const handleJump = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Section progress indicator"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
    >
      {NAV_LINKS.map((sec) => {
        const isActive = activeSection === sec.id;

        return (
          <a
            key={sec.id}
            href={sec.href}
            aria-label={`Jump to ${sec.name}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => {
              event.preventDefault();
              handleJump(sec.id);
            }}
            className="group relative flex items-center justify-end py-1 pl-4"
          >
            <span className="mr-3 px-2.5 py-1 rounded-md bg-navy/95 border border-border-subtle font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-soft-white opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-[0_8px_20px_rgba(3,5,12,0.5)]">
              <span className="text-cyan mr-1.5">{sec.code}</span>
              <span>{sec.name}</span>
            </span>

            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'w-[3px] h-7 bg-gradient-to-b from-electric via-violet to-cyan shadow-[0_0_12px_rgba(85,230,255,0.45)]'
                  : 'w-[2px] h-4 bg-border-subtle group-hover:bg-muted-slate group-focus-visible:bg-cyan'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
