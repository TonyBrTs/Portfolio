'use client';

import { useEffect, useState } from 'react';
import { DARK_SECTION_IDS, SECTION_IDS } from '@/data/navigation';

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [headerSection, setHeaderSection] = useState<string>('hero');

  useEffect(() => {
    const centerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0,
      },
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) centerObserver.observe(element);
    });

    const updateHeaderSection = () => {
      const probeY = 48;
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setHeaderSection((prev) => (prev === id ? prev : id));
          return;
        }
      }
    };

    updateHeaderSection();
    window.addEventListener('scroll', updateHeaderSection, { passive: true });
    window.addEventListener('resize', updateHeaderSection, { passive: true });

    return () => {
      centerObserver.disconnect();
      window.removeEventListener('scroll', updateHeaderSection);
      window.removeEventListener('resize', updateHeaderSection);
    };
  }, []);

  return {
    activeSection,
    isDarkBg: DARK_SECTION_IDS.has(activeSection),
    isHeaderDark: DARK_SECTION_IDS.has(headerSection),
  };
}
