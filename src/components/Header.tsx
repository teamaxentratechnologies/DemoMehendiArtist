import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Bridal', href: '#bridal-special' },
  { label: 'Contact', href: '#booking' },
] as const;

export const Header: React.FC<HeaderProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#2C221B]/10 py-3.5 text-[#2C221B]'
            : 'bg-gradient-to-b from-[#132A1F]/65 via-[#132A1F]/28 to-transparent py-5 text-[#FAF6EE]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
          >
            {STUDIO_CONFIG.brandName}
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:flex items-center gap-7 lg:gap-9 text-[14px] font-medium ${
              scrolled ? 'text-[#5A4A3E]' : 'text-[#FAF6EE]/90'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`editorial-link whitespace-nowrap shrink-0 transition-colors ${
                  scrolled ? 'hover:text-[#1B3B2B]' : 'hover:text-[#D8BF89]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 ${
                scrolled
                  ? 'bg-[#1B3B2B] text-[#FAF6EE] hover:bg-[#132A1F]'
                  : 'bg-[#FAF6EE] text-[#1B3B2B] hover:bg-[#D8BF89] hover:text-[#132A1F]'
              }`}
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                scrolled
                  ? 'text-[#1B3B2B] hover:bg-[#E8DCC8]/70'
                  : 'text-[#FAF6EE] hover:bg-[#FAF6EE]/15'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden bg-[#132A1F]/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-[82%] max-w-sm bg-[#FAF6EE] text-[#2C221B] px-8 pt-24 pb-10 flex flex-col justify-between shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="font-serif text-3xl font-medium py-3.5 border-b border-[#2C221B]/10 text-[#2C221B] hover:text-[#1B3B2B] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs text-[#6B806D] tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="w-full py-3.5 px-6 bg-[#1B3B2B] text-[#FAF6EE] text-sm font-medium tracking-wide hover:bg-[#132A1F] transition-colors"
                >
                  Book Your Appointment
                </button>
                <p className="text-xs text-[#5A4A3E] text-center">
                  {STUDIO_CONFIG.studioLocation}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
