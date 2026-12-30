'use client';

import { NAV_LINKS } from '@/data/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';

export default function ScrollIndicator() {
  const { activeSection, isDarkBg } = useActiveSection();

  return (
    <aside
      aria-label="Section progress indicator"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
    >
      {NAV_LINKS.map((sec) => {
        const isActive = activeSection === sec.id;

        return (
          <a
            key={sec.id}
            href={sec.href}
            aria-label={`Jump to ${sec.name}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={(e) => {
              e.preventDefault();
              const elem = document.getElementById(sec.id);
              if (elem) elem.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative flex items-center justify-end py-1 pl-4"
          >
            <span
              className={`mr-3 px-2.5 py-0.5 rounded-md font-mono text-[10px] font-medium uppercase tracking-[0.14em] opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap border shadow-sm ${
                isDarkBg
                  ? 'bg-dark-surface border-dark-border text-white'
                  : 'bg-surface border-border-light text-foreground'
              }`}
            >
              {sec.name}
            </span>

            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? isDarkBg
                    ? 'w-[3px] h-7 bg-gradient-to-b from-accent-blue-dark to-accent-cyan-dark'
                    : 'w-[3px] h-7 bg-primary'
                  : isDarkBg
                    ? 'w-[2px] h-4 bg-dark-border group-hover:bg-dark-muted'
                    : 'w-[2px] h-4 bg-[#D2CFC8] group-hover:bg-muted'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
