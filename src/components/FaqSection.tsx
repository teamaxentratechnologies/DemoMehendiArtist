import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/studioData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 sm:py-28 bg-[#F2EADF] border-t border-[#2C221B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium">
              <span>Questions</span>
              <span className="h-px w-10 bg-[#C5A25D]" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.15rem)] leading-[1.1] font-medium text-[#2C221B]">
              Frequently asked before booking.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A4A3E]">
              Everything you need to know about reservations, organic stain preparation, custom
              bridal layouts, and destination travel.
            </p>
          </div>

          {/* Accordion List */}
          <div className="lg:col-span-8 border-t border-[#2C221B]/15">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#2C221B]/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-serif text-[23px] sm:text-[26px] leading-[1.25] font-medium text-[#2C221B] group-hover:text-[#1B3B2B] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border shrink-0 flex items-center justify-center transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#1B3B2B] border-[#1B3B2B] text-[#FAF6EE]'
                          : 'border-[#2C221B]/25 text-[#2C221B] group-hover:border-[#1B3B2B]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 text-[15px] leading-[1.78] text-[#5A4A3E]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
