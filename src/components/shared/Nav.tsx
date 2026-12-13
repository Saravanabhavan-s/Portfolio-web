'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, SECTIONS } from '@/lib/constants';
import { useSectionInView } from '@/hooks/useSectionInView';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { RESUME_URL } from '@/lib/constants';
import { FiArrowUpRight } from 'react-icons/fi';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useSectionInView(SECTIONS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled ? 'glass-nav border-b border-border' : ''
        }`}
      >
        <div className="section-container flex items-center justify-between h-14 md:h-16">
          {/* Logo — simple text */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-semibold text-text hover:text-accent transition-colors"
          >
            sb.
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 ml-auto mr-5">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.replace('#', '');
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`text-[13px] transition-colors ${
                    isActive ? 'text-text' : 'text-text-dim hover:text-text-muted'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            {RESUME_URL && (
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-accent/35 bg-accent/10 text-[12.5px] font-medium text-accent hover:bg-accent/15 transition-colors"
              >
                Resume <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            <ThemeToggle />
          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1"
            aria-label="Menu"
          >
            <span className={`block w-5 h-px bg-text transition-all ${mobileOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
            <span className={`block w-5 h-px bg-text transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-px bg-text transition-all ${mobileOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99] md:hidden flex flex-col items-center justify-center gap-6"
            style={{ background: 'rgba(var(--bg-rgb), 0.96)', backdropFilter: 'blur(40px)' }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => scrollTo(link.href)}
                className="text-xl text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            {RESUME_URL && (
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xl text-accent">
                Resume <FiArrowUpRight className="w-5 h-5" />
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
