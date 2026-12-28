import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 lg:py-32 bg-[#F2EADF] border-y border-[#2C221B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
              className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium"
            >
              <span>Our Services</span>
              <span className="h-px w-10 bg-[#C5A25D]" aria-hidden="true" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#2C221B]"
            >
              Crafted for every ceremony, intimate or grand.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-[15px] leading-relaxed text-[#5A4A3E] max-w-md"
          >
            From heirloom full-arm bridal artistry to airy contemporary Arabic vines, select any
            service below to begin a tailored WhatsApp enquiry.
          </motion.p>
        </div>

        {/* 10 Service Cards Grid — clean single-elevation editorial framing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: (idx % 5) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col bg-[#FAF6EE] border border-[#2C221B]/10 transition-all duration-300 hover:border-[#C5A25D]/80"
            >
              {/* Photographic Header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1B3B2B]/10">
                <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                  <ResilientImage
                    src={service.image}
                    alt={`${service.title} by Meher Henna`}
                    objectPosition={service.objectPosition}
                    scale={service.scale}
                    className="w-full h-full object-cover"
                    fallbackTitle={service.title}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#132A1F]/40 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-[12px] text-[#6B806D] mb-2">
                  <span>{service.category}</span>
                  <span className="tabular-nums text-[#9F7F3E] font-medium">{service.index}</span>
                </div>

                <h3 className="font-serif text-[22px] leading-[1.2] font-semibold text-[#2C221B] group-hover:text-[#1B3B2B] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5A4A3E] flex-1">
                  {service.description}
                </p>

                <div className="mt-5 pt-3.5 border-t border-[#2C221B]/10 flex items-center justify-between gap-3">
                  <span className="text-[12px] text-[#7A6B5D] tabular-nums whitespace-nowrap">
                    {service.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#1B3B2B] hover:text-[#9F7F3E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
