import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';
import { MehendiCrestLogo } from './OrnamentalMotifs';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About the Artist', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio Gallery', href: '#portfolio' },
  { label: 'Bridal Signature', href: '#bridal-special' },
  { label: 'Book Enquiry', href: '#booking' },
] as const;

const FOOTER_SERVICES = [
  'Bridal Mehendi',
  'Engagement Mehendi',
  'Arabic Mehendi',
  'Traditional Indian Mehendi',
  'Minimal Mehendi',
  'Customized Mehendi Designs',
] as const;

export const Footer: React.FC<FooterProps> = ({ onSelectService }) => {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    `Namaste ${STUDIO_CONFIG.brandName}, I would like to enquire about a mehendi appointment.`
  );

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#132A1F] text-[#FAF6EE] border-t border-[#D8BF89]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[#D8BF89]">
              <MehendiCrestLogo className="w-8 h-8" />
              <span className="font-serif text-3xl font-medium text-[#FAF6EE] tracking-tight">
                {STUDIO_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-[1.78] text-[#FAF6EE]/75 max-w-sm">
              Bespoke bridal, engagement, Arabic, and traditional Indian henna artistry crafted
              with pure organic Sojat henna for celebrations across India and destination venues.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Meher Henna on Instagram"
                className="w-10 h-10 rounded-full border border-[#FAF6EE]/25 text-[#FAF6EE] hover:border-[#D8BF89] hover:text-[#D8BF89] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Meher Henna on WhatsApp"
                className="w-10 h-10 rounded-full border border-[#FAF6EE]/25 text-[#FAF6EE] hover:border-[#D8BF89] hover:text-[#D8BF89] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-xl text-[#D8BF89] font-medium mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/78">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="hover:text-[#FAF6EE] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-xl text-[#D8BF89] font-medium mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-[#FAF6EE]/78">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="hover:text-[#FAF6EE] transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-xl text-[#D8BF89] font-medium mb-4">Connect</h4>
            <div className="space-y-3 text-sm text-[#FAF6EE]/78">
              <p>{STUDIO_CONFIG.studioLocation}</p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[#FAF6EE] hover:text-[#D8BF89] transition-colors tabular-nums"
              >
                {STUDIO_CONFIG.whatsappDisplay}
              </a>
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#FAF6EE] transition-colors"
              >
                {STUDIO_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-14 pt-7 border-t border-[#FAF6EE]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EE]/60">
          <p>
            © {year} {STUDIO_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Client demonstration portfolio · Enquiries routed via WhatsApp placeholder.</p>
        </div>
      </div>
    </footer>
  );
};
