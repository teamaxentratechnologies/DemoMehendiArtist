import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/studioData';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { LotusDivider, PaisleyMotif } from './OrnamentalMotifs';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onBookClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onBookClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] paper-grain overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-16 text-[#6B806D]/18 animate-float-slow hidden lg:block"
      >
        <PaisleyMotif className="w-28 h-36" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex"
          >
            <div className="relative w-full overflow-hidden aspect-[3/4] lg:aspect-auto lg:min-h-[560px]">
              <motion.div style={{ y: imageY }} className="w-full h-[110%] -mt-[5%]">
                <ResilientImage
                  src={IMAGES.artistPortrait}
                  alt={`${STUDIO_CONFIG.artistName}, principal mehendi artist applying intricate bridal henna in her studio`}
                  objectPosition="50% 25%"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Delicate inset hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#FAF6EE]/45"
              />
            </div>

            {/* Subtle editorial offset frame behind bottom right */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -right-4 w-2/3 h-2/3 border-b border-r border-[#C5A25D]/60 pointer-events-none"
            />
          </motion.div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center lg:pl-6"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-4 font-medium">
              <span>About the Artist</span>
              <span className="h-px w-10 bg-[#C5A25D]" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.1] font-medium text-[#2C221B]">
              Slow craft, organic henna, and stories traced by hand.
            </h2>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.8] text-[#5A4A3E] max-w-2xl">
              Led by <strong className="font-semibold text-[#2C221B]">{STUDIO_CONFIG.artistName}</strong>,{' '}
              {STUDIO_CONFIG.brandName} brings over ten years of dedicated specialization in Indian bridal,
              heritage Rajasthani, and contemporary minimal mehendi. Trained in classical architectural jaali
              and botanical linework, every commission begins with a quiet conversation about your outfits,
              ceremonies, and personal milestones.
            </p>

            <p className="mt-4 text-[15px] sm:text-base leading-[1.8] text-[#5A4A3E] max-w-2xl">
              Our artistic philosophy favors breathing space, crisp symmetry, and pure botanical ingredients.
              Every cone is hand-rolled with triple-sifted Sojat henna leaves, lemon, and therapeutic essential
              oils—never synthetic dyes—yielding a velvety mahogany stain that deepens beautifully across
              your wedding celebrations.
            </p>

            {/* Unboxed editorial specializations */}
            <div className="mt-10 pt-8 border-t border-[#2C221B]/12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-xl font-semibold text-[#1B3B2B]">Bridal Storytelling</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4A3E]">
                  Custom couple names, dates, venue arches, and fine figurative artistry.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#1B3B2B]">Pure Sojat Formula</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4A3E]">
                  Small-batch organic henna paste crafted fresh for every wedding morning.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#1B3B2B]">Studio &amp; Travel</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5A4A3E]">
                  Home appointments across Jaipur and Mumbai, plus destination weddings.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#1B3B2B] text-[#FAF6EE] text-sm font-medium tracking-wide hover:bg-[#132A1F] transition-colors"
              >
                <span>Reserve Your Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <span className="font-serif italic text-xl text-[#5A4A3E]">
                — {STUDIO_CONFIG.artistName}
              </span>
            </div>

            <LotusDivider className="w-36 text-[#C5A25D] mt-10 justify-start" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
