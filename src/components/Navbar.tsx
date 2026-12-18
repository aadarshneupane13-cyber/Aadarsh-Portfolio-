import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { CommandMenu } from './CommandMenu';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${scrolled
          ? 'border-b border-[#27272a]/80 bg-[#09090b]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
          }`}
      >
        <motion.span
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-violet-400/80 via-blue-400/80 to-violet-400/80"
        />

        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5"
        >
          {/* Personal Monogram & Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2.5 focus-visible:rounded-lg"
          >
            <span className="relative grid h-8 w-8 place-items-center rounded-lg border border-[#27272a] bg-[#0f0f13] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-violet-500/40">
              <svg
                viewBox="0 0 32 32"
                className="h-4 w-4 text-[#fafafa]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 23L13.5 9L20 23M9.5 18.5H17.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 23V9L26 23V9"
                  stroke="url(#an-grad)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="an-grad" x1="21" y1="9" x2="26" y2="23" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#a78bfa" />
                    <stop offset="1" stopColor="#60a5fa" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-[#fafafa]">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${isActive ? 'text-[#fafafa]' : 'text-[#a1a1aa] hover:text-[#fafafa]'
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg border border-white/10 bg-white/[0.06]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Utility Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu"
              aria-keyshortcuts="Meta+K Control+K"
              className="flex h-9 items-center gap-2 rounded-lg border border-[#27272a] bg-[#0f0f13]/80 px-2.5 text-[#a1a1aa] transition-colors hover:border-white/20 hover:bg-[#16161d] hover:text-[#fafafa]"
            >
              <Command className="h-3.5 w-3.5" />
              <kbd className="hidden font-mono text-[10px] tracking-wide lg:inline">⌘ K</kbd>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#fafafa] px-3.5 text-[13px] font-semibold text-[#09090b] transition-all hover:bg-white/90 active:scale-[0.97] sm:inline-flex"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#27272a] bg-[#0f0f13] text-[#fafafa] transition-colors hover:bg-[#16161d] lg:hidden"
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${mobileOpen ? 'top-1.5 rotate-45' : 'top-0'
                    }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${mobileOpen ? 'top-1.5 -rotate-45' : 'top-3'
                    }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[#27272a] bg-[#09090b]/95 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto max-w-5xl space-y-1 px-5 py-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${isActive
                        ? 'border border-violet-500/30 bg-violet-500/10 text-white'
                        : 'text-[#a1a1aa] hover:bg-[#16161d] hover:text-white'
                        }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                        {item.href.replace('#', '')}
                      </span>
                    </a>
                  );
                })}
                <div className="pt-2">
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#fafafa] text-sm font-semibold text-[#09090b]"
                  >
                    <span>Let&apos;s Connect</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />
    </>
  );
};
