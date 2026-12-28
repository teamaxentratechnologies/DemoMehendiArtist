import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/studioData';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { MandalaRing, PaisleyMotif } from './OrnamentalMotifs';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onExploreClick: () => void;
  onBookClick: () => void;
}

const METRICS = [
  { value: '10+', label: 'Years of Bridal Craft' },
  { value: '450+', label: 'Brides Adorned' },
  { value: '100%', label: 'Organic Sojat Henna' },
  { value: '14+', label: 'Destination Cities' },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onBookClick }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <>
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[#132A1F]"
      >
        {/* Parallax Hero Background Photography */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <ResilientImage
            src={IMAGES.heroBridal}
            alt="Intricate bridal mehendi hands against a deep forest green and ivory silk lehenga"
            loading="eager"
            fetchPriority="high"
            objectPosition="68% 46%"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Measured directional scrim for high legibility on the left while preserving vivid henna detail */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#132A1F]/88 via-[#132A1F]/58 to-[#132A1F]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#132A1F]/70 via-transparent to-[#132A1F]/35"
        />

        {/* Delicate floating Indian-inspired linework motifs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-28 text-[#D8BF89]/25 animate-slow-spin hidden md:block"
        >
          <MandalaRing className="w-[340px] h-[340px]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[14%] text-[#D8BF89]/35 animate-float-slow hidden lg:block"
        >
          <PaisleyMotif className="w-16 h-20" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[42%] bottom-[12%] text-[#D8BF89]/28 animate-float-reverse hidden lg:block"
        >
          <PaisleyMotif className="w-12 h-16 rotate-12" />
        </div>

        {/* Hero Typography Content */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-20 sm:pt-32 sm:pb-24"
        >
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13px] tracking-[0.18em] text-[#D8BF89] mb-5 font-medium"
            >
              Jaipur &amp; Mumbai · Destination Weddings
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.85rem,6vw,5.15rem)] leading-[1.03] font-medium text-[#FAF6EE] tracking-[-0.015em]"
            >
              {STUDIO_CONFIG.tagline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#FAF6EE]/86 max-w-xl font-normal"
            >
              {STUDIO_CONFIG.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FAF6EE] text-[#1B3B2B] text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-200 hover:bg-[#D8BF89] hover:text-[#132A1F]"
              >
                <span>Explore Our Art</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#FAF6EE]/55 text-[#FAF6EE] text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-200 hover:bg-[#FAF6EE]/12 hover:border-[#D8BF89]"
              >
                <span>Book Your Appointment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Quiet scroll indicator line */}
        <motion.button
          type="button"
          onClick={onExploreClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          aria-label="Scroll to portfolio"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-[#FAF6EE]/75 hover:text-[#D8BF89] transition-colors"
        >
          <span className="text-[11px] tracking-[0.2em]">Scroll</span>
          <motion.span
            animate={{ scaleY: [0.35, 1, 0.35], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-[#D8BF89] origin-top"
          />
        </motion.button>
      </section>

      {/* Full-Width Credentials Strip directly below hero */}
      <div className="bg-[#F2EADF] border-b border-[#2C221B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
          {METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:border-l sm:first:border-l-0 border-[#2C221B]/12 sm:pl-6 sm:first:pl-0"
            >
              <span className="font-serif text-3xl sm:text-4xl font-medium text-[#1B3B2B] tabular-nums">
                {item.value}
              </span>
              <span className="mt-1 text-xs sm:text-[13px] text-[#5A4A3E] tracking-wide">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-[#2C221B]/8 bg-[#FAF6EE] py-3.5 select-none"
      >
        <div className="animate-marquee flex items-center gap-10 text-[#6B806D] text-xs tracking-[0.22em]">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10 shrink-0 pr-10">
              <span>Bridal Mehendi</span>
              <span className="text-[#C5A25D]">✦</span>
              <span>Organic Sojat Henna</span>
              <span className="text-[#C5A25D]">✦</span>
              <span>Arabic &amp; Minimal Art</span>
              <span className="text-[#C5A25D]">✦</span>
              <span>Custom Couple Motifs</span>
              <span className="text-[#C5A25D]">✦</span>
              <span>Destination Weddings</span>
              <span className="text-[#C5A25D]">✦</span>
              <span>Heritage Indian Designs</span>
              <span className="text-[#C5A25D]">✦</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
