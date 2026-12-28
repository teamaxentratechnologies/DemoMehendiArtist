import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Eye,
  Feather,
  Leaf,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { BOOKING_STEPS, WHY_CHOOSE_US } from '../data/studioData';

const FEATURE_ICONS = [Feather, Leaf, Award, ShieldCheck, MapPin, Eye];

export const ProcessAndTrustSection: React.FC = () => {
  return (
    <div className="bg-[#FAF6EE] paper-grain">
      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 border-b border-[#2C221B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium">
                <span>Why Choose Us</span>
                <span className="h-px w-10 bg-[#C5A25D]" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.1] font-medium text-[#2C221B]">
                Thoughtful craftsmanship from first sketch to final stain.
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-[#5A4A3E] max-w-md">
              Every appointment is designed around comfort, skin safety, and timeless bridal
              aesthetics that photograph gracefully.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {WHY_CHOOSE_US.map((feature, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: (idx % 3) * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group p-7 bg-[#F2EADF]/70 border border-[#2C221B]/10 hover:border-[#C5A25D]/80 transition-colors duration-300"
                >
                  <div className="w-11 h-11 rounded-full border border-[#C5A25D]/60 bg-[#FAF6EE] text-[#1B3B2B] flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-[#1B3B2B] group-hover:text-[#FAF6EE]">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-[25px] font-medium text-[#2C221B]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#5A4A3E]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Booking Process */}
      <section className="py-20 sm:py-28 bg-[#F2EADF] border-b border-[#2C221B]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium">
              <span className="h-px w-8 bg-[#C5A25D]" aria-hidden="true" />
              <span>Booking Process</span>
              <span className="h-px w-8 bg-[#C5A25D]" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.1] font-medium text-[#2C221B]">
              Four simple steps to your celebration.
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {/* Subtle connecting horizontal hairline on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-[#C5A25D]/45"
            />

            {BOOKING_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="relative z-10 w-12 h-12 rounded-full bg-[#FAF6EE] border border-[#C5A25D] text-[#1B3B2B] font-serif text-lg font-semibold tabular-nums flex items-center justify-center mb-6">
                  {step.number}
                </div>
                <h3 className="font-serif text-[23px] leading-snug font-semibold text-[#2C221B]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.72] text-[#5A4A3E] max-w-[260px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
