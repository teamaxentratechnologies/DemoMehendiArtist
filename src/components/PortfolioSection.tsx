import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onEnquireDesign: (serviceHint: string, designTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onEnquireDesign }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeLightboxItem: PortfolioItem | null =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  // Reset lightbox if filter changes
  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  // Keyboard navigation & body scroll lock for Lightbox
  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIndex, filteredItems.length]);

  const handleEnquireFromLightbox = (item: PortfolioItem) => {
    setSelectedIndex(null);
    const serviceMatch = item.categories.includes('Bridal')
      ? 'Bridal Mehendi'
      : item.categories.includes('Arabic')
      ? 'Arabic Mehendi'
      : item.categories.includes('Minimal')
      ? 'Minimal Mehendi'
      : item.categories.includes('Engagement')
      ? 'Engagement Mehendi'
      : item.categories.includes('Customized Designs')
      ? 'Customized Mehendi Designs'
      : 'Traditional Indian Mehendi';
    onEnquireDesign(serviceMatch, item.title);
  };

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] paper-grain"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium"
          >
            <span className="h-px w-8 bg-[#C5A25D]" aria-hidden="true" />
            <span>Selected Portfolio</span>
            <span className="h-px w-8 bg-[#C5A25D]" aria-hidden="true" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.08] font-medium text-[#2C221B]"
          >
            An intimate study of stain, line, and ornament.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-[15px] leading-relaxed text-[#5A4A3E]"
          >
            Filter by style or ceremony, and tap any photograph for a closer full-screen view and
            application notes.
          </motion.p>
        </div>

        {/* Interactive Category Filter Bar with animated underline indicator */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-2 mb-12 border-b border-[#2C221B]/12 pb-3"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-3 py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#1B3B2B]' : 'text-[#7A6B5D] hover:text-[#2C221B]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="portfolioActiveTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-2 right-2 -bottom-[13px] h-[2px] bg-[#1B3B2B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry-Style Gallery */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedIndex(idx)}
                data-cursor-label="View"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndex(idx);
                  }
                }}
                aria-label={`View ${item.title} in full screen`}
                className="group relative break-inside-avoid overflow-hidden bg-[#1B3B2B]/8 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C5A25D]"
              >
                <div className={`relative w-full ${item.aspectClass} overflow-hidden`}>
                  <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                    <ResilientImage
                      src={item.image}
                      alt={item.title}
                      objectPosition={item.objectPosition}
                      scale={item.scale}
                      className="w-full h-full object-cover"
                      fallbackTitle={item.title}
                    />
                  </div>

                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#132A1F]/85 via-[#132A1F]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex flex-col justify-between p-5">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-full bg-[#FAF6EE]/18 backdrop-blur-sm border border-[#FAF6EE]/35 text-[#FAF6EE] flex items-center justify-center transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-[12px] text-[#D8BF89] tracking-wide">
                        {item.displayCategory}
                      </p>
                      <h3 className="font-serif text-2xl text-[#FAF6EE] font-medium leading-tight mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Clean unboxed editorial caption below image (visible on touch/mobile & desktop) */}
                <figcaption className="bg-[#FAF6EE] pt-3.5 pb-2 flex items-baseline justify-between gap-4 border-b border-[#2C221B]/10">
                  <div>
                    <p className="font-serif text-[19px] font-medium text-[#2C221B] group-hover:text-[#1B3B2B] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[12px] text-[#7A6B5D] mt-0.5">
                      {item.displayCategory} · {item.duration}
                    </p>
                  </div>
                  <span className="text-[12px] text-[#9F7F3E] shrink-0 hidden sm:inline">
                    View
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-[#5A4A3E]">
            <p className="font-serif text-2xl">No designs found in this category.</p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 text-sm font-medium text-[#1B3B2B] underline underline-offset-4"
            >
              View all portfolio designs
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Luxury Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] bg-[#0F2118]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full border border-[#FAF6EE]/30 text-[#FAF6EE] hover:bg-[#FAF6EE]/12 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute top-6 left-5 sm:left-8 text-xs tracking-[0.2em] text-[#D8BF89] tabular-nums">
              {String(selectedIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')}
            </div>

            {/* Modal Body */}
            <motion.div
              key={activeLightboxItem.id}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[86vh] grid grid-cols-1 lg:grid-cols-12 bg-[#FAF6EE] overflow-hidden shadow-2xl"
            >
              {/* Image pane */}
              <div className="relative lg:col-span-7 bg-[#132A1F] aspect-[4/3] lg:aspect-auto lg:min-h-[520px] max-h-[55vh] lg:max-h-[84vh] overflow-hidden">
                <ResilientImage
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  objectPosition={activeLightboxItem.objectPosition}
                  scale={activeLightboxItem.scale}
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackTitle={activeLightboxItem.title}
                />

                {filteredItems.length > 1 && (
                  <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="Previous design"
                      className="pointer-events-auto w-10 h-10 rounded-full bg-[#132A1F]/70 border border-[#FAF6EE]/30 text-[#FAF6EE] hover:bg-[#1B3B2B] flex items-center justify-center transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % filteredItems.length)}
                      aria-label="Next design"
                      className="pointer-events-auto w-10 h-10 rounded-full bg-[#132A1F]/70 border border-[#FAF6EE]/30 text-[#FAF6EE] hover:bg-[#1B3B2B] flex items-center justify-center transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Detail pane */}
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between bg-[#FAF6EE] text-[#2C221B] overflow-y-auto">
                <div>
                  <p className="text-xs tracking-[0.18em] text-[#6B806D] font-medium">
                    {activeLightboxItem.displayCategory}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-[34px] leading-[1.12] font-medium text-[#2C221B]">
                    {activeLightboxItem.title}
                  </h3>

                  <p className="mt-5 text-[15px] leading-[1.75] text-[#5A4A3E]">
                    {activeLightboxItem.description}
                  </p>

                  <div className="mt-7 pt-5 border-t border-[#2C221B]/12 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#7A6B5D]">Application time</span>
                      <span className="font-medium text-[#2C221B] tabular-nums">
                        {activeLightboxItem.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#7A6B5D]">Stain note</span>
                      <span className="font-medium text-[#2C221B]">
                        {activeLightboxItem.stainNote}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2C221B]/12">
                  <button
                    type="button"
                    onClick={() => handleEnquireFromLightbox(activeLightboxItem)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#1B3B2B] text-[#FAF6EE] text-sm font-medium tracking-wide hover:bg-[#132A1F] transition-colors"
                  >
                    <span>Request Similar Design</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
