import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/studioData';
import { LotusDivider } from './OrnamentalMotifs';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = SAMPLE_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] paper-grain"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium">
            <span className="h-px w-8 bg-[#C5A25D]" aria-hidden="true" />
            <span>Kind Words · Demo Testimonials</span>
            <span className="h-px w-8 bg-[#C5A25D]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.1] font-medium text-[#2C221B]">
            Notes from brides and families.
          </h2>
          <p className="mt-2.5 text-xs text-[#7A6B5D]">
            Sample client testimonials displayed for portfolio demonstration.
          </p>
        </div>

        {/* Animated Editorial Quote Frame */}
        <div className="relative bg-[#F2EADF] border border-[#2C221B]/10 px-6 sm:px-14 py-12 sm:py-16 text-center min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              {/* Stars */}
              <div
                className="flex items-center gap-1.5 text-[#C5A25D] mb-6"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#C5A25D]" />
                ))}
              </div>

              <blockquote className="font-serif italic text-[clamp(1.35rem,2.7vw,2.05rem)] leading-[1.45] text-[#2C221B] max-w-3xl">
                “{current.quote}”
              </blockquote>

              <LotusDivider className="w-32 text-[#C5A25D] my-7" />

              <div>
                <p className="font-serif text-xl font-semibold text-[#1B3B2B]">
                  {current.name}
                </p>
                <p className="mt-1 text-xs sm:text-[13px] text-[#7A6B5D]">
                  {current.celebration} · {current.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-[#2C221B]/20 text-[#2C221B] hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF6EE] flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Select testimonial">
            {SAMPLE_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View review by ${item.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#1B3B2B]'
                    : 'w-2 bg-[#2C221B]/25 hover:bg-[#C5A25D]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-[#2C221B]/20 text-[#2C221B] hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#FAF6EE] flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
