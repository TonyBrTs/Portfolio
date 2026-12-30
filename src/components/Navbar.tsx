'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/data/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { motionConfig } from '@/lib/motionConfig';

export default function Navbar() {
  const { activeSection, isHeaderDark } = useActiveSection();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        isHeaderDark
          ? isScrolled
            ? 'bg-dark-surface/94 border-dark-border text-white shadow-[0_8px_28px_rgba(0,0,0,0.34)]'
            : 'bg-dark-surface/84 border-dark-border/80 text-white shadow-[0_2px_12px_rgba(0,0,0,0.20)]'
          : isScrolled
            ? 'bg-surface/94 border-border-light text-foreground shadow-[0_8px_28px_rgba(21,23,29,0.08)]'
            : 'bg-surface/84 border-border-light/90 text-foreground shadow-[0_2px_14px_rgba(21,23,29,0.04)]'
      }`}
    >
      {/* Signature 2px Vibrant accent hairline along top edge */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-primary via-violet to-cyan"
      />

      {/* Desktop & Tablet: Crisp 5-Link Bar */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:flex items-center justify-center h-16 section-container"
      >
        <div className="flex items-center gap-2 lg:gap-3 text-[15px] font-medium tracking-[-0.015em]">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`relative px-4 lg:px-5 py-2 rounded-full whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? isHeaderDark
                      ? 'text-white font-semibold'
                      : 'text-primary font-semibold'
                    : isHeaderDark
                      ? 'text-white/75 hover:text-white hover:bg-white/[0.07]'
                      : 'text-foreground/75 hover:text-foreground hover:bg-foreground/[0.05]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavHighlight"
                    transition={{ duration: 0.25, ease: motionConfig.easing }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isHeaderDark
                        ? 'bg-primary/30 border border-accent-blue-dark/45'
                        : 'bg-primary-soft border border-primary/20'
                    }`}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Mobile: Clean Visible Bar + 5-Link Menu */}
      <div className="md:hidden">
        <div className="section-container h-14 flex items-center justify-end">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`w-10 h-10 flex items-center justify-center rounded-full border transition-colors duration-200 ${
              isOpen
                ? 'bg-primary border-primary text-white'
                : isHeaderDark
                  ? 'bg-dark border-dark-border text-white'
                  : 'bg-background border-border-light text-foreground'
            }`}
          >
            {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: motionConfig.duration.fast, ease: motionConfig.easing }}
              className={`border-t ${
                isHeaderDark
                  ? 'bg-dark border-dark-border text-white'
                  : 'bg-surface border-border-light text-foreground'
              }`}
            >
              <div className="section-container py-3 flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(false);
                        scrollToSection(link.id);
                      }}
                      className={`px-4 py-3 rounded-xl text-[16px] font-medium transition-colors ${
                        isActive
                          ? isHeaderDark
                            ? 'bg-primary/25 text-white font-semibold'
                            : 'bg-primary-soft text-primary font-semibold'
                          : isHeaderDark
                            ? 'text-white/80 hover:text-white hover:bg-dark-surface'
                            : 'text-foreground/80 hover:text-foreground hover:bg-background'
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
