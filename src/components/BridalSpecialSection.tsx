import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/studioData';
import { LotusDivider, MandalaRing } from './OrnamentalMotifs';
import { ResilientImage } from './ResilientImage';

interface BridalSpecialSectionProps {
  onEnquireBridal: () => void;
}

const BRIDAL_HIGHLIGHTS = [
  {
    title: 'Bride & Groom Name Artistry',
    description:
      'Your names or initials gracefully hidden inside lotus petals, peacock plumes, or intricate wrist borders for the cherished wedding morning reveal.',
  },
  {
    title: 'Wedding Date Customization',
    description:
      'Delicate numerals and ceremonial calendar flourishes seamlessly woven into the cuff band to commemorate your exact wedding date.',
  },
  {
    title: 'Bespoke Story Elements',
    description:
      'Custom sketches incorporating palace arches, baraat motifs, favorite blooms, travel silhouettes, or cherished couple portraits.',
  },
  {
    title: 'Heirloom Stain & Aftercare',
    description:
      'Fresh small-batch organic Sojat henna paired with clove-infused sealing balm guidance for a deep, photograph-ready mahogany hue.',
  },
] as const;

export const BridalSpecialSection: React.FC<BridalSpecialSectionProps> = ({
  onEnquireBridal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);

  return (
    <section
      id="bridal-special"
      ref={sectionRef}
      className="relative bg-[#1B3B2B] text-[#FAF6EE] overflow-hidden"
    >
      {/* Full-Width Dramatic Bridal Showcase Banner */}
      <div className="relative h-[56vh] sm:h-[66vh] lg:h-[74vh] w-full overflow-hidden bg-[#132A1F]">
        <motion.div
          style={{ y: imgY }}
          className="absolute inset-0 h-[116%] -top-[8%] will-change-transform"
        >
          <ResilientImage
            src={IMAGES.bridalSpecialWide}
            alt="Royal Indian bride in forest green velvet dupatta displaying customized full-arm bridal mehendi"
            objectPosition="50% 36%"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1B3B2B] via-[#132A1F]/28 to-[#132A1F]/40"
        />

        <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="text-xs tracking-[0.22em] text-[#D8BF89] font-medium mb-3"
          >
            The Bridal Signature
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.06] font-medium text-[#FAF6EE] max-w-3xl"
          >
            Bespoke bridal mehendi painted as a lasting heirloom.
          </motion.h2>
        </div>
      </div>

      {/* Editorial Bridal Details Grid */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-20 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-6 text-[#D8BF89]/10 animate-slow-spin hidden lg:block"
        >
          <MandalaRing className="w-[380px] h-[380px]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-[15.5px] sm:text-base leading-[1.82] text-[#FAF6EE]/85">
              Your bridal mehendi is one of the most photographed and intimate rituals of the
              wedding week. We reserve only a curated number of brides each month so every pattern
              receives unhurried planning, custom sketching, and meticulous execution from palm to
              elbow and delicate feet.
            </p>
            <p className="mt-4 text-[15.5px] sm:text-base leading-[1.82] text-[#FAF6EE]/80">
              Whether you envision classic dense Marwari symmetry or a refined palace-inspired
              layout with breathable spacing, our consultations align every motif with your bridal
              lehenga, jewelry cuffs, and wedding venue aesthetic.
            </p>

            <div className="mt-9">
              <button
                type="button"
                onClick={onEnquireBridal}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D8BF89] text-[#132A1F] text-sm font-semibold tracking-wide hover:bg-[#FAF6EE] transition-colors"
              >
                <span>Enquire for Bridal Booking</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <LotusDivider className="w-36 text-[#C5A25D] mt-10 justify-start" />
          </motion.div>

          {/* 4 Customization Highlights Right */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10 relative z-10">
            {BRIDAL_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="pt-5 border-t border-[#D8BF89]/35"
              >
                <span className="text-xs text-[#D8BF89] tabular-nums tracking-[0.16em]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAF6EE]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#FAF6EE]/78">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
