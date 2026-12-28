import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BookingFormPayload,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  formatWhatsAppBookingMessage,
} from '../config/studioConfig';
import { SERVICES } from '../data/studioData';

interface BookingSectionProps {
  preselectedService: string;
  prefillNote: string;
}

type FormErrors = Partial<Record<keyof BookingFormPayload, string>>;

export const BookingSection: React.FC<BookingSectionProps> = ({
  preselectedService,
  prefillNote,
}) => {
  const [formData, setFormData] = useState<BookingFormPayload>({
    fullName: '',
    whatsappNumber: '',
    serviceType: preselectedService || 'Bridal Mehendi',
    eventDate: '',
    eventLocation: '',
    numberOfPeople: '1',
    additionalRequirements: prefillNote || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync external service/design selection into form
  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefillNote) {
      setFormData((prev) => ({ ...prev, additionalRequirements: prefillNote }));
    }
  }, [prefillNote]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = formData.whatsappNumber.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.whatsappNumber = 'Please enter a valid WhatsApp number.';
    }
    if (!formData.serviceType.trim()) {
      nextErrors.serviceType = 'Please choose a service type.';
    }
    if (!formData.eventDate) {
      nextErrors.eventDate = 'Please select your event date.';
    }
    if (!formData.eventLocation.trim()) {
      nextErrors.eventLocation = 'Please enter your event city or venue.';
    }
    const peopleCount = Number(formData.numberOfPeople);
    if (!formData.numberOfPeople.trim() || Number.isNaN(peopleCount) || peopleCount < 1) {
      nextErrors.numberOfPeople = 'Please enter at least 1 person.';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof BookingFormPayload,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (preparedEnquiry) {
      setPreparedEnquiry(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedEnquiry(null);
      return;
    }

    const message = formatWhatsAppBookingMessage(formData);
    const url = buildWhatsAppUrl(message);
    setPreparedEnquiry({ message, url });
    setCopied(false);

    // Open WhatsApp in a new tab directly on user submit gesture when permitted
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full bg-[#FAF6EE] border border-[#2C221B]/18 px-4 py-3 text-[14.5px] text-[#2C221B] placeholder:text-[#8E8072] focus:outline-none focus:border-[#1B3B2B] transition-colors';

  const labelBase = 'block text-[13px] font-medium text-[#2C221B] mb-2';

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Namaste ${STUDIO_CONFIG.brandName}, I would like to enquire about mehendi bookings and availability.`
  );

  return (
    <section
      id="booking"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] paper-grain border-t border-[#2C221B]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#6B806D] mb-3.5 font-medium">
              <span>Enquire &amp; Book</span>
              <span className="h-px w-10 bg-[#C5A25D]" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] font-medium text-[#2C221B]">
              Begin your bridal enquiry on WhatsApp.
            </h2>

            <p className="mt-5 text-[15px] leading-[1.78] text-[#5A4A3E]">
              Share your event date, venue, and preferred design style below. Submitting opens a
              pre-formatted WhatsApp enquiry so we can personally confirm availability and share
              custom pricing.
            </p>

            {/* Honest note on booking & demo number */}
            <div className="mt-6 p-4 bg-[#F2EADF] border border-[#C5A25D]/40 text-[13px] leading-relaxed text-[#5A4A3E]">
              Appointments are confirmed personally after our studio checks date availability on
              WhatsApp. This showcase uses a configurable demo WhatsApp number placeholder.
            </div>

            <div className="mt-10 space-y-5 border-t border-[#2C221B]/12 pt-8 text-[14.5px]">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-[#2C221B] hover:text-[#1B3B2B] group transition-colors"
              >
                <span className="w-10 h-10 rounded-full border border-[#2C221B]/15 flex items-center justify-center shrink-0 group-hover:border-[#1B3B2B] group-hover:bg-[#1B3B2B] group-hover:text-[#FAF6EE] transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#7A6B5D]">WhatsApp Enquiries</p>
                  <p className="font-medium mt-0.5 tabular-nums">
                    {STUDIO_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-[#2C221B] hover:text-[#1B3B2B] group transition-colors"
              >
                <span className="w-10 h-10 rounded-full border border-[#2C221B]/15 flex items-center justify-center shrink-0 group-hover:border-[#1B3B2B] group-hover:bg-[#1B3B2B] group-hover:text-[#FAF6EE] transition-colors">
                  <Instagram className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#7A6B5D]">Instagram Portfolio</p>
                  <p className="font-medium mt-0.5">{STUDIO_CONFIG.instagramHandle}</p>
                </div>
              </a>

              <div className="flex items-start gap-4 text-[#2C221B]">
                <span className="w-10 h-10 rounded-full border border-[#2C221B]/15 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#7A6B5D]">Studio Email</p>
                  <p className="font-medium mt-0.5">{STUDIO_CONFIG.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-[#2C221B]">
                <span className="w-10 h-10 rounded-full border border-[#2C221B]/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#7A6B5D]">Studio Location</p>
                  <p className="font-medium mt-0.5">{STUDIO_CONFIG.studioLocation}</p>
                  <p className="text-xs text-[#7A6B5D] mt-0.5">{STUDIO_CONFIG.serviceArea}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 text-[#2C221B]">
                <span className="w-10 h-10 rounded-full border border-[#2C221B]/15 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs text-[#7A6B5D]">Consultation Hours</p>
                  <p className="font-medium mt-0.5">{STUDIO_CONFIG.workingHours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right WhatsApp Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#F2EADF] border border-[#2C221B]/12 p-6 sm:p-10 lg:p-12"
          >
            <h3 className="font-serif text-3xl font-medium text-[#2C221B] mb-2">
              Booking Enquiry Form
            </h3>
            <p className="text-sm text-[#5A4A3E] mb-8">
              Complete the details below to prepare your personalized WhatsApp message.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className={labelBase}>
                    Full Name <span className="text-[#9F7F3E]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g., Priya Sharma"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${errors.fullName ? 'border-[#8B2D2D]' : ''}`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#8B2D2D]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="whatsappNumber" className={labelBase}>
                    WhatsApp Number <span className="text-[#9F7F3E]">*</span>
                  </label>
                  <input
                    id="whatsappNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98XXX XXXXX"
                    value={formData.whatsappNumber}
                    onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    className={`${inputBase} tabular-nums ${
                      errors.whatsappNumber ? 'border-[#8B2D2D]' : ''
                    }`}
                  />
                  {errors.whatsappNumber && (
                    <p className="mt-1.5 text-xs text-[#8B2D2D]">{errors.whatsappNumber}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="serviceType" className={labelBase}>
                    Service Type <span className="text-[#9F7F3E]">*</span>
                  </label>
                  <select
                    id="serviceType"
                    value={formData.serviceType}
                    onChange={(e) => handleChange('serviceType', e.target.value)}
                    aria-invalid={Boolean(errors.serviceType)}
                    className={`${inputBase} ${errors.serviceType ? 'border-[#8B2D2D]' : ''}`}
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1.5 text-xs text-[#8B2D2D]">{errors.serviceType}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="eventDate" className={labelBase}>
                    Event Date <span className="text-[#9F7F3E]">*</span>
                  </label>
                  <input
                    id="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => handleChange('eventDate', e.target.value)}
                    aria-invalid={Boolean(errors.eventDate)}
                    className={`${inputBase} tabular-nums ${
                      errors.eventDate ? 'border-[#8B2D2D]' : ''
                    }`}
                  />
                  {errors.eventDate && (
                    <p className="mt-1.5 text-xs text-[#8B2D2D]">{errors.eventDate}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="eventLocation" className={labelBase}>
                    Event Location <span className="text-[#9F7F3E]">*</span>
                  </label>
                  <input
                    id="eventLocation"
                    type="text"
                    placeholder="City, neighborhood, or venue"
                    value={formData.eventLocation}
                    onChange={(e) => handleChange('eventLocation', e.target.value)}
                    aria-invalid={Boolean(errors.eventLocation)}
                    className={`${inputBase} ${errors.eventLocation ? 'border-[#8B2D2D]' : ''}`}
                  />
                  {errors.eventLocation && (
                    <p className="mt-1.5 text-xs text-[#8B2D2D]">{errors.eventLocation}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="numberOfPeople" className={labelBase}>
                    Number of People <span className="text-[#9F7F3E]">*</span>
                  </label>
                  <input
                    id="numberOfPeople"
                    type="number"
                    min="1"
                    max="200"
                    placeholder="1"
                    value={formData.numberOfPeople}
                    onChange={(e) => handleChange('numberOfPeople', e.target.value)}
                    aria-invalid={Boolean(errors.numberOfPeople)}
                    className={`${inputBase} tabular-nums ${
                      errors.numberOfPeople ? 'border-[#8B2D2D]' : ''
                    }`}
                  />
                  {errors.numberOfPeople && (
                    <p className="mt-1.5 text-xs text-[#8B2D2D]">{errors.numberOfPeople}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="additionalRequirements" className={labelBase}>
                  Additional Requirements
                </label>
                <textarea
                  id="additionalRequirements"
                  rows={4}
                  placeholder="Share preferred motifs, couple names/date customization, home service notes, or design references..."
                  value={formData.additionalRequirements}
                  onChange={(e) => handleChange('additionalRequirements', e.target.value)}
                  className={`${inputBase} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-[#1B3B2B] text-[#FAF6EE] text-sm font-medium tracking-wide hover:bg-[#132A1F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Now on WhatsApp</span>
              </button>
            </form>

            {/* Transparent Prepared WhatsApp Enquiry Preview */}
            <AnimatePresence>
              {preparedEnquiry && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-7 p-5 bg-[#FAF6EE] border border-[#1B3B2B]/25 space-y-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1B3B2B]">
                      Your WhatsApp enquiry is ready to send
                    </p>
                    <p className="text-xs text-[#5A4A3E] mt-1">
                      Your booking is not yet confirmed automatically. Please send this message on
                      WhatsApp so our studio can verify availability.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-[12.5px] leading-relaxed text-[#2C221B] bg-[#F2EADF]/70 p-4 border border-[#2C221B]/10 max-h-52 overflow-y-auto">
                    {preparedEnquiry.message}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedEnquiry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B3B2B] text-[#FAF6EE] text-xs font-medium hover:bg-[#132A1F] transition-colors"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#2C221B]/25 text-[#2C221B] text-xs font-medium hover:border-[#1B3B2B] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1B3B2B]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
