/**
 * Centralized Studio Configuration
 * Update the WhatsApp number, contact email, social links, and studio address
 * in this single file to customize the site for a live artist.
 */
export const STUDIO_CONFIG = {
  brandName: 'Meher Henna',
  artistName: 'Ananya Deshmukh',
  artistTitle: 'Principal Bridal Mehendi Artist',
  tagline: 'Where Art Meets Tradition',
  subtitle: 'Creating timeless henna artistry for your most beautiful celebrations.',

  // Demo placeholder WhatsApp number (digits only with country code, no + or spaces)
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210 (Demo)',
  isDemoNumber: true,

  email: 'enquiries@meherhenna.demo',
  instagramHandle: '@meherhenna.studio',
  instagramUrl: 'https://instagram.com/meherhenna.studio',

  studioLocation: 'C-Scheme, Jaipur & Bandra West, Mumbai',
  serviceArea: 'Available across India & Destination Weddings Worldwide',
  workingHours: 'By Appointment · Mon–Sun, 10:00 AM – 8:00 PM',
} as const;

export interface BookingFormPayload {
  fullName: string;
  whatsappNumber: string;
  serviceType: string;
  eventDate: string;
  eventLocation: string;
  numberOfPeople: string;
  additionalRequirements: string;
}

export function formatWhatsAppBookingMessage(data: BookingFormPayload): string {
  const formattedDate = data.eventDate
    ? new Date(`${data.eventDate}T00:00:00`).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'To be decided';

  const lines = [
    `Namaste ${STUDIO_CONFIG.brandName},`,
    `I would like to enquire about a mehendi appointment.`,
    '',
    `Full Name: ${data.fullName.trim()}`,
    `WhatsApp Number: ${data.whatsappNumber.trim()}`,
    `Service Type: ${data.serviceType}`,
    `Event Date: ${formattedDate}`,
    `Event Location: ${data.eventLocation.trim()}`,
    `Number of People: ${data.numberOfPeople.trim() || '1'}`,
  ];

  if (data.additionalRequirements.trim()) {
    lines.push(`Additional Requirements: ${data.additionalRequirements.trim()}`);
  }

  lines.push('', 'Looking forward to hearing from you regarding availability and details.');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
