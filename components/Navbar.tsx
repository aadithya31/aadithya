'use client';

import { useEffect, useState } from 'react';
import { Menu, MessageSquare, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/lib/profile-data';

interface NavbarProps {
  onOpenChat: () => void;
}

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
] as const;

export function Navbar({ onOpenChat }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b border-grey-rule pt-[env(safe-area-inset-top)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 min-h-16 md:min-h-20 py-2 flex items-center justify-between gap-2 sm:gap-4 md:gap-6">
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-2.5 group whitespace-nowrap shrink-0 min-h-11 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-dark-primary-container text-dark-on-primary-container font-display font-bold text-lg border border-accent-crimson transition-transform duration-150 ease-out group-hover:scale-105 shrink-0">
            {PROFILE.monogram}
          </span>
          <span className="font-label text-xs sm:text-sm font-bold text-dark-on-surface tracking-wider">
            {PROFILE.brandMark}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-xs text-grey-score hover:text-dark-primary transition-colors duration-150 whitespace-nowrap shrink-0 py-2 relative after:content-[''] after:block after:h-px after:bg-dark-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenChat();
            }}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-3.5 sm:px-5 md:px-6 py-2 rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-xs md:text-sm font-bold border border-accent-crimson transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {/* <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" /> */}
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Talk to Me</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-dark-surface-container text-dark-on-surface border border-grey-rule hover:border-dark-primary transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-t border-grey-rule bg-dark-surface-container-lowest px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-sm text-grey-score hover:text-dark-primary min-h-11 flex items-center px-3 rounded hover:bg-dark-surface-container-low transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
