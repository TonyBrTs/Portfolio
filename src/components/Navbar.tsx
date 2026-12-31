'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CONTACT_INFO, NAV_LINKS } from '@/data/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { motionConfig } from '@/lib/motionConfig';

export default function Navbar() {
  const { activeSection } = useActiveSection();
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      {/* Desktop Floating Smoked-Glass Capsule */}
      <div className="hidden md:flex justify-center pt-4 px-4 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto surface-smoked-glass w-full max-w-[1180px] h-[58px] rounded-full px-3 lg:px-4 flex items-center justify-between gap-2 transition-all duration-300 ${
            isScrolled
              ? 'shadow-[0_18px_48px_rgba(3,5,12,0.68),inset_0_1px_0_rgba(233,236,245,0.14)] border-soft-white/15'
              : 'shadow-[0_12px_32px_rgba(3,5,12,0.42),inset_0_1px_0_rgba(233,236,245,0.09)]'
          }`}
        >
          {/* Left: Monogram + Identity Link */}
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('hero');
            }}
            className="inline-flex items-center gap-2.5 pl-1 pr-2 py-1.5 rounded-full text-soft-white hover:text-white transition-colors shrink-0 group"
          >
            <span className="w-8 h-8 rounded-full bg-navy border border-border-subtle group-hover:border-electric/70 flex items-center justify-center font-mono text-[11px] font-semibold tracking-[0.08em] text-cyan transition-colors">
              AB
            </span>
            <span className="text-[13px] lg:text-[14px] font-semibold tracking-[-0.02em] whitespace-nowrap">
              {CONTACT_INFO.name}
            </span>
          </a>

          {/* Center: 6 Section Links with Framer Motion Active Indicator (M15) */}
          <div className="flex items-center gap-0.5 lg:gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`relative px-2.5 lg:px-3.5 py-2 rounded-full text-[13px] lg:text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-muted-slate hover:text-soft-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: motionConfig.duration.button, ease: motionConfig.easing }
                      }
                      className="absolute inset-0 rounded-full -z-10 bg-electric/22 border border-electric-bright/45 shadow-[inset_0_1px_0_rgba(233,236,245,0.14)]"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Right: Direct Résumé Pill Link */}
          <a
            href={CONTACT_INFO.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-full bg-navy/90 border border-border-subtle hover:border-cyan/60 text-soft-white hover:text-white text-[13px] font-medium whitespace-nowrap transition-all duration-200 shrink-0 group"
          >
            <span>Résumé</span>
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="text-cyan transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>
      </div>

      {/* Mobile Top Bar + Full-Width Smoked-Glass Slide-Down Drawer */}
      <div className="md:hidden pointer-events-auto">
        <div
          className={`border-b backdrop-blur-xl transition-all duration-200 ${
            isScrolled || isOpen
              ? 'bg-midnight/92 border-border-subtle shadow-[0_12px_32px_rgba(3,5,12,0.55)]'
              : 'bg-midnight/75 border-border-subtle/60'
          }`}
        >
          <div className="section-container h-16 flex items-center justify-between">
            <a
              href="#hero"
              aria-label="Scroll to top - Anthony Barrantes"
              onClick={(event) => {
                event.preventDefault();
                setIsOpen(false);
                scrollToSection('hero');
              }}
              className="min-w-[44px] min-h-[44px] inline-flex items-center gap-2.5 text-soft-white"
            >
              <span className="w-9 h-9 rounded-full bg-navy border border-border-subtle flex items-center justify-center font-mono text-[12px] font-semibold tracking-[0.08em] text-cyan">
                AB
              </span>
              <span className="text-[14px] font-semibold tracking-[-0.02em]">
                {CONTACT_INFO.name}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`cursor-pointer w-11 h-11 flex items-center justify-center rounded-full border transition-colors duration-200 ${
                isOpen
                  ? 'bg-electric border-electric-bright text-white'
                  : 'bg-navy/90 border-border-subtle text-soft-white hover:border-electric/65'
              }`}
            >
              {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: prefersReducedMotion ? 0 : motionConfig.duration.micro,
                ease: motionConfig.easing,
              }}
              className="bg-[#070912]/97 backdrop-blur-2xl border-b border-border-subtle shadow-[0_24px_60px_rgba(3,5,12,0.88)]"
            >
              <div className="section-container py-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        setIsOpen(false);
                        scrollToSection(link.id);
                      }}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl flex items-center justify-between text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-electric/22 border border-electric-bright/40 text-white font-semibold'
                          : 'text-soft-white/85 hover:text-white hover:bg-navy/70 border border-transparent'
                      }`}
                    >
                      <span>{link.name}</span>
                      <span
                        className={`font-mono text-[11px] tracking-[0.14em] ${
                          isActive ? 'text-cyan' : 'text-muted-gray'
                        }`}
                      >
                        {link.code}
                      </span>
                    </a>
                  );
                })}

                <div className="pt-2 mt-1 border-t border-border-subtle">
                  <a
                    href={CONTACT_INFO.cvPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="min-h-[46px] w-full px-4 py-2.5 rounded-xl bg-navy/90 border border-border-subtle hover:border-cyan/60 text-soft-white hover:text-white text-[14px] font-semibold flex items-center justify-between transition-colors"
                  >
                    <span>Résumé</span>
                    <ArrowUpRight size={16} className="text-cyan" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
