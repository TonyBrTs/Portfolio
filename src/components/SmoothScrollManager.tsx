'use client';

import { useEffect, useRef } from 'react';
import { SECTION_IDS } from '@/data/navigation';

export default function SmoothScrollManager() {
  const isScrolling = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const getSections = () =>
      SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const getCurrentSectionIndex = (sections: HTMLElement[]) => {
      let currentIndex = 0;
      let maxVisibleArea = -1;

      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0),
        );
        if (visibleHeight > maxVisibleArea) {
          maxVisibleArea = visibleHeight;
          currentIndex = i;
        }
      });

      return currentIndex;
    };

    const navigateByDirection = (direction: 1 | -1, prevent: () => void) => {
      const sections = getSections();
      if (sections.length === 0) return;

      const currentIndex = getCurrentSectionIndex(sections);
      const rect = sections[currentIndex].getBoundingClientRect();

      if (direction === 1 && rect.bottom > window.innerHeight + 5) return;
      if (direction === -1 && rect.top < -5) return;

      const nextIndex = Math.max(0, Math.min(currentIndex + direction, sections.length - 1));
      if (currentIndex !== nextIndex) {
        prevent();
        isScrolling.current = true;
        sections[nextIndex].scrollIntoView({ behavior: 'smooth' });
        window.setTimeout(() => {
          isScrolling.current = false;
        }, 700);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const isNavKey =
        e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'PageDown' || e.key === 'PageUp';
      if (!isNavKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (isScrolling.current) {
        e.preventDefault();
        return;
      }

      const direction: 1 | -1 = e.key === 'ArrowDown' || e.key === 'PageDown' ? 1 : -1;
      navigateByDirection(direction, () => e.preventDefault());
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
