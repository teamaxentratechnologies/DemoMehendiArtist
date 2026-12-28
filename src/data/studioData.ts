export const IMAGES = {
  heroBridal: '/src/assets/images/hero_bridal_mehendi_1798473015283.jpg',
  artistPortrait: '/src/assets/images/artist_portrait_1798473017516.jpg',
  bridalHands: '/src/assets/images/portfolio_bridal_hands_1798473017386.jpg',
  arabicMinimal: '/src/assets/images/portfolio_arabic_minimal_1798473016620.jpg',
  bridalFeet: '/src/assets/images/portfolio_bridal_feet_1798473018449.jpg',
  bridalSpecialWide: '/src/assets/images/bridal_special_wide_1798473018564.jpg',
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  image: string;
  objectPosition?: string;
  scale?: number;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bridal-mehendi',
    index: '01',
    title: 'Bridal Mehendi',
    description:
      'Full-arm and feet heirloom artistry woven with peacocks, lotuses, sacred symbols, and your personal love story.',
    duration: '5–7 Hours',
    category: 'Signature Bridal',
    image: IMAGES.bridalSpecialWide,
    objectPosition: '50% 60%',
  },
  {
    id: 'engagement-mehendi',
    index: '02',
    title: 'Engagement Mehendi',
    description:
      'Refined wrist-to-mid-forearm patterns balancing delicate floral jaali with airy negative space for ring ceremonies.',
    duration: '2–3 Hours',
    category: 'Celebrations',
    image: IMAGES.heroBridal,
    objectPosition: '70% 55%',
  },
  {
    id: 'arabic-mehendi',
    index: '03',
    title: 'Arabic Mehendi',
    description:
      'Flowing diagonal vines, shaded botanical petals, and sculptural open spacing inspired by classic Gulf motifs.',
    duration: '60–90 Mins',
    category: 'Contemporary',
    image: IMAGES.arabicMinimal,
    objectPosition: '50% 50%',
  },
  {
    id: 'traditional-indian-mehendi',
    index: '04',
    title: 'Traditional Indian Mehendi',
    description:
      'Dense Rajasthani and Marwari compositions featuring kalash, paisley domes, temple arches, and crisp checkerboard grids.',
    duration: '3–5 Hours',
    category: 'Heritage Craft',
    image: IMAGES.bridalHands,
    objectPosition: '50% 45%',
  },
  {
    id: 'minimal-mehendi',
    index: '05',
    title: 'Minimal Mehendi',
    description:
      'Quietly modern mandalas, fine finger cuffs, and delicate leafy trails suited for intimate ceremonies and modern brides.',
    duration: '45–60 Mins',
    category: 'Modern Edit',
    image: IMAGES.arabicMinimal,
    objectPosition: '68% 72%',
    scale: 1.32,
  },
  {
    id: 'portrait-mehendi',
    index: '06',
    title: 'Portrait Mehendi',
    description:
      'Bespoke fine-line bridal and groom likenesses, baraat processions, or cherished pets seamlessly framed within floral borders.',
    duration: '6–8 Hours',
    category: 'Bespoke Art',
    image: IMAGES.bridalSpecialWide,
    objectPosition: '50% 72%',
    scale: 1.28,
  },
  {
    id: 'wedding-guest-mehendi',
    index: '07',
    title: 'Wedding Guest Mehendi',
    description:
      'Coordinated studio teams delivering graceful palms, wrist bracelets, and quick floral trails for family and wedding guests.',
    duration: 'Group Packages',
    category: 'Events & Family',
    image: IMAGES.artistPortrait,
    objectPosition: '62% 76%',
    scale: 1.24,
  },
  {
    id: 'baby-shower-mehendi',
    index: '08',
    title: 'Baby Shower Mehendi',
    description:
      'Gentle 100% organic henna patterns celebrating motherhood with cradles, floral crowns, tiny footprints, and soft paisleys.',
    duration: '2–3 Hours',
    category: 'Milestones',
    image: IMAGES.bridalFeet,
    objectPosition: '50% 42%',
    scale: 1.22,
  },
  {
    id: 'festival-mehendi',
    index: '09',
    title: 'Festival Mehendi',
    description:
      'Festive designs tailored for Karwa Chauth, Teej, Diwali, and Eid with deep rich stain preparation and timeless elegance.',
    duration: '60–120 Mins',
    category: 'Seasonal',
    image: IMAGES.bridalHands,
    objectPosition: '50% 25%',
    scale: 1.25,
  },
  {
    id: 'customized-mehendi-designs',
    index: '10',
    title: 'Customized Mehendi Designs',
    description:
      'One-on-one sketch consultations embedding wedding dates, initials, destination silhouettes, and family heritage motifs.',
    duration: 'Custom Quote',
    category: 'Bespoke Art',
    image: IMAGES.heroBridal,
    objectPosition: '65% 42%',
    scale: 1.28,
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Bridal',
  'Arabic',
  'Traditional',
  'Minimal',
  'Full Hand',
  'Feet Mehendi',
  'Engagement',
  'Customized Designs',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export interface PortfolioItem {
  id: string;
  title: string;
  categories: Exclude<PortfolioCategory, 'All'>[];
  displayCategory: string;
  aspectClass: string;
  image: string;
  objectPosition?: string;
  scale?: number;
  stainNote: string;
  duration: string;
  description: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'royal-peacock-bridal',
    title: 'Symmetric Peacock Bridal Palms',
    categories: ['Bridal', 'Traditional', 'Full Hand'],
    displayCategory: 'Bridal · Traditional',
    aspectClass: 'aspect-[3/4]',
    image: IMAGES.bridalHands,
    objectPosition: '50% 50%',
    stainNote: '48-hour mahogany stain',
    duration: '6 hours',
    description:
      'Twin Rajasthani peacocks framed by lotus buds, hand-ruled jaali latticework, and crisp cuff borders flowing up to the bangles.',
  },
  {
    id: 'emerald-heirloom-brides',
    title: 'Emerald Silk Engagement Edit',
    categories: ['Engagement', 'Bridal', 'Full Hand'],
    displayCategory: 'Engagement · Full Hand',
    aspectClass: 'aspect-[4/5]',
    image: IMAGES.heroBridal,
    objectPosition: '66% 52%',
    scale: 1.12,
    stainNote: 'Deep burgundy finish',
    duration: '4 hours',
    description:
      'Intricate forearm bandwork layered with concentric mandalas, crafted to harmonize effortlessly with kundan and emerald heirloom jewelry.',
  },
  {
    id: 'mogra-arabic-vines',
    title: 'Mogra & Leaf Arabic Trail',
    categories: ['Arabic', 'Minimal', 'Engagement'],
    displayCategory: 'Arabic · Minimal',
    aspectClass: 'aspect-[4/3]',
    image: IMAGES.arabicMinimal,
    objectPosition: '50% 50%',
    stainNote: 'Organic Sojat paste',
    duration: '75 minutes',
    description:
      'Airy diagonal vine compositions accented with shaded petals and whisper-fine fingertip dots that frame natural hand movement.',
  },
  {
    id: 'payal-mandala-feet',
    title: 'Mandala & Lotus Bridal Feet',
    categories: ['Feet Mehendi', 'Bridal', 'Traditional'],
    displayCategory: 'Feet Mehendi · Bridal',
    aspectClass: 'aspect-[4/3]',
    image: IMAGES.bridalFeet,
    objectPosition: '50% 50%',
    stainNote: 'Warm clove-oil seal',
    duration: '3 hours',
    description:
      'Radiant centerpiece sun mandalas anchored by twin rows of lotus petals and delicate lace straps designed to sit cleanly beneath antique payals.',
  },
  {
    id: 'palace-story-arms',
    title: 'Courtyard Heirloom Full Arms',
    categories: ['Bridal', 'Customized Designs', 'Full Hand'],
    displayCategory: 'Bridal · Customized',
    aspectClass: 'aspect-[4/5]',
    image: IMAGES.bridalSpecialWide,
    objectPosition: '50% 42%',
    scale: 1.32,
    stainNote: 'Rich velvet tone',
    duration: '7 hours',
    description:
      'A bespoke palace-inspired narrative weaving temple arches, concealed couple initials, and elbow-length filigree borders.',
  },
  {
    id: 'fine-jaali-wrist-study',
    title: 'Jaali Lattice & Cuff Study',
    categories: ['Traditional', 'Customized Designs', 'Full Hand'],
    displayCategory: 'Traditional · Detail',
    aspectClass: 'aspect-[4/3]',
    image: IMAGES.bridalHands,
    objectPosition: '50% 18%',
    scale: 1.36,
    stainNote: 'Micro-cone linework',
    duration: '2.5 hours',
    description:
      'Close study of architectural wrist cuffs crowned with twin arched peacock plumes that transition gracefully into wedding bangles.',
  },
  {
    id: 'contemporary-finger-minimal',
    title: 'Minimal Finger & Arch Detail',
    categories: ['Minimal', 'Arabic'],
    displayCategory: 'Minimal · Modern',
    aspectClass: 'aspect-[3/4]',
    image: IMAGES.arabicMinimal,
    objectPosition: '66% 68%',
    scale: 1.48,
    stainNote: 'Natural eucalyptus blend',
    duration: '50 minutes',
    description:
      'Curved minimalist arcs paired with botanical finger tips tailored for cocktail evenings, bridesmaids, and contemporary brides.',
  },
  {
    id: 'studio-custom-wrist',
    title: 'Live Bespoke Wrist Application',
    categories: ['Customized Designs', 'Engagement', 'Traditional'],
    displayCategory: 'Customized · Studio',
    aspectClass: 'aspect-[3/4]',
    image: IMAGES.artistPortrait,
    objectPosition: '58% 68%',
    scale: 1.24,
    stainNote: 'Fresh small-batch cones',
    duration: '2 hours',
    description:
      'Every motif is hand-drawn freehand without stencils, allowing custom names, dates, and motifs to fit naturally across the wrist.',
  },
  {
    id: 'lotus-anklet-close',
    title: 'Delicate Lotus Toe Lace',
    categories: ['Feet Mehendi', 'Minimal', 'Traditional'],
    displayCategory: 'Feet Mehendi · Detail',
    aspectClass: 'aspect-[4/3]',
    image: IMAGES.bridalFeet,
    objectPosition: '42% 68%',
    scale: 1.42,
    stainNote: '48-hour dark finish',
    duration: '90 minutes',
    description:
      'Precision toe borders echoing classic bridal jewelry geometry with clean breathing space across the arch of the foot.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Customized Designs',
    description:
      'Every bridal layout is sketched uniquely around your story, incorporating motifs, initials, and dates that feel deeply personal.',
  },
  {
    title: 'Premium Quality Mehendi',
    description:
      'Hand-mixed in small batches using triple-sifted organic Sojat henna, pure essential oils, and zero synthetic dyes or PPD.',
  },
  {
    title: 'Professional Artist',
    description:
      'Over a decade of bridal specialization bringing calm pacing, crisp symmetry, and reliable time management on wedding mornings.',
  },
  {
    title: 'Hygienic Application',
    description:
      'Single-use hand-rolled micro-tip cones, sanitized workspaces, and skin-safe essential oil blends tailored for sensitive skin.',
  },
  {
    title: 'On-location Services',
    description:
      'Seamless travel to bridal suites, private residences, heritage palaces, and destination wedding venues across India and abroad.',
  },
  {
    title: 'Attention to Detail',
    description:
      'Razor-clean negative space, even line weights, and balanced compositions photographed beautifully from every angle.',
  },
] as const;

export const BOOKING_STEPS = [
  {
    number: '01',
    title: 'Choose Your Mehendi Service',
    description:
      'Browse our bridal, engagement, Arabic, minimal, or customized artistry offerings to find the style suited to your celebration.',
  },
  {
    number: '02',
    title: 'Share Your Event Details',
    description:
      'Send your wedding date, venue, guest count, and design inspiration directly through our WhatsApp enquiry form.',
  },
  {
    number: '03',
    title: 'Confirm Your Appointment',
    description:
      'We reply personally on WhatsApp with availability, tailored pricing, and simple booking details to reserve your date.',
  },
  {
    number: '04',
    title: 'Enjoy Your Beautiful Mehendi',
    description:
      'Relax while our team arrives with freshly rolled organic cones and crafts a rich, long-lasting mahogany stain.',
  },
] as const;

export interface TestimonialItem {
  id: string;
  name: string;
  celebration: string;
  location: string;
  rating: number;
  quote: string;
}

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    name: 'Rhea & Siddharth Kulkarni',
    celebration: 'Sample Review · Bridal Mehendi',
    location: 'Udaipur Palace Wedding',
    rating: 5,
    quote:
      'Ananya woven our wedding date and tiny lotus motifs into both palms so delicately that every guest leaned in to admire them. The organic stain turned a deep espresso mahogany right before the pheras.',
  },
  {
    id: 'review-2',
    name: 'Meera & Kabir Mehta',
    celebration: 'Sample Review · Engagement & Family',
    location: 'Mumbai Residence Ceremony',
    rating: 5,
    quote:
      'What stood out most was her calm presence during a lively morning. Our custom Arabic trails felt effortlessly modern, airy, and completely free of harsh chemicals.',
  },
  {
    id: 'review-3',
    name: 'Kavya Nair',
    celebration: 'Sample Review · Destination Bridal',
    location: 'Jaipur Heritage Resort',
    rating: 5,
    quote:
      'From the first WhatsApp consultation to the aftercare balm guide, everything felt unhurried and deeply thoughtful. Even my grandmother asked for her own traditional mandala palm.',
  },
  {
    id: 'review-4',
    name: 'Nandini Verma',
    celebration: 'Sample Review · Minimal Bridal Edit',
    location: 'New Delhi Intimate Wedding',
    rating: 5,
    quote:
      'I wanted restrained negative space instead of heavy elbow coverage, and Meher Henna interpreted my vision exquisitely. Clean lines, balanced spacing, and gorgeous photographs.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'How early should I book bridal mehendi?',
    answer:
      'For peak wedding seasons (October to March), we recommend enquiring 3 to 6 months in advance to reserve your preferred date and morning or evening slot. Off-season and intimate dates can sometimes be accommodated 3 to 4 weeks prior.',
  },
  {
    question: 'Do you provide home services?',
    answer:
      'Yes. We bring a calm, self-contained studio setup directly to your residence, hotel suite, or wedding venue—complete with freshly rolled organic henna cones, protective drapes, and aftercare guidance.',
  },
  {
    question: 'Can I customize my bridal design?',
    answer:
      'Absolutely. Bridal bookings include a personal consultation where we sketch bespoke elements such as bride and groom names, wedding dates, architectural venue silhouettes, lotus motifs, or subtle family keepsake symbols.',
  },
  {
    question: 'How long does mehendi application take?',
    answer:
      'A classic full-arm and feet bridal set typically requires 5 to 7 hours depending on intricacy and customization. Engagement designs take 2 to 3 hours, while Arabic and minimal hands usually finish within 45 to 90 minutes.',
  },
  {
    question: 'Do you travel for weddings?',
    answer:
      'Yes, we regularly travel across Jaipur, Mumbai, Udaipur, Delhi, Goa, and international destination wedding locations. Travel and accommodation logistics are shared transparently during your WhatsApp enquiry.',
  },
  {
    question: 'How can I confirm my appointment?',
    answer:
      'Submit your event details via the enquiry form to open a pre-formatted chat on WhatsApp. After we verify date availability and share your customized estimate, appointments are confirmed directly through our studio booking steps—no automated online checkout is required.',
  },
];
