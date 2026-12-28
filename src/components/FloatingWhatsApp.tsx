import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';

export const FloatingWhatsApp: React.FC = () => {
  const waUrl = buildWhatsAppUrl(
    `Namaste ${STUDIO_CONFIG.brandName}, I would like to enquire about mehendi services and available dates.`
  );

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 h-12 sm:h-12 px-4 sm:px-5 rounded-full bg-[#1B3B2B] text-[#FAF6EE] border border-[#D8BF89]/60 shadow-lg hover:bg-[#132A1F] transition-colors"
    >
      <MessageCircle className="w-5 h-5 text-[#D8BF89] shrink-0" />
      <span className="hidden sm:inline text-[13px] font-medium tracking-wide whitespace-nowrap">
        WhatsApp Enquiry
      </span>
    </motion.a>
  );
};
