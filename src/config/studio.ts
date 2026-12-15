/**
 * Central Studio Configuration for IMAGEFACTOR_Y
 * --------------------------------------------
 * Sanchay Verma can update availability, contact details, or service offerings here
 * without editing any page components.
 */

export const STUDIO_CONFIG = {
  brandName: 'IMAGEFACTOR_Y',
  brandLower: 'imagefactor_y',
  photographer: 'Sanchay Verma',
  phoneDisplay: '+91 7070948397',
  phoneRaw: '917070948397',
  phoneHref: 'tel:+917070948397',
  email: 'Vsanchayverma1234@gmail.com',
  instagramUrl: 'https://www.instagram.com/imagefactor_y/',
  instagramHandle: '@imagefactor_y',

  // Owner-configurable booking availability badge
  availableForBookings: true,
  bookingStatusText: 'Available for Bookings',
  unavailableStatusText: 'Bookings Paused — Enquire for Future Dates',

  // Photographer portrait used on Homepage About Preview & /about page
  photographerPortrait: {
    src: '/images/portrait/' + encodeURIComponent('WhatsApp Image 2026-12-15 at 23.04.41 (1).jpeg'),
    alt: 'Sanchay Verma looking through the camera viewfinder — IMAGEFACTOR_Y',
    caption: 'Sanchay Verma behind the lens',
  },
} as const;

export interface ServiceOffering {
  id: string;
  title: string;
  bookingValue: string;
  categorySlug?: string;
  summary: string;
  deliverables: string[];
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'wedding',
    title: 'Wedding & Pre-Wedding Stories',
    bookingValue: 'Wedding',
    categorySlug: 'wedding',
    summary:
      'Intimate, emotion-led wedding and pre-wedding photography capturing traditions, unguarded gestures, and celebrations as they naturally unfold.',
    deliverables: ['Ceremony & candid coverage', 'Couple & pre-wedding portraits', 'Curated high-resolution gallery'],
  },
  {
    id: 'portrait',
    title: 'Editorial & Personal Portraits',
    bookingValue: 'Portrait',
    categorySlug: 'portrait',
    summary:
      'Expressive individual, conceptual, fashion, and professional portraits shaped with deliberate natural and studio light.',
    deliverables: ['Creative direction & location framing', 'Studio or outdoor natural light', 'Color-graded archival edits'],
  },
  {
    id: 'product',
    title: 'Commercial & Product Photography',
    bookingValue: 'Product',
    categorySlug: 'product',
    summary:
      'Tactile still-life, close-up detail, and conceptual brand imagery designed to give objects character, mood, and presence.',
    deliverables: ['Styled tabletop & detail frames', 'Brand-aligned lighting setups', 'Web & campaign ready assets'],
  },
  {
    id: 'political',
    title: 'Political & Public Event Coverage',
    bookingValue: 'Political/Event',
    categorySlug: 'political',
    summary:
      'Discreet, factual, documentary coverage of public gatherings, leadership interactions, official briefings, and civic moments.',
    deliverables: ['Live event & stage documentation', 'Official meeting coverage', 'Prompt editorial image turnaround'],
  },
  {
    id: 'street-nature',
    title: 'Street, Travel & Fine-Art Commissions',
    bookingValue: 'Nature',
    categorySlug: 'nature',
    summary:
      'Atmospheric landscape, wildlife, urban life, and visual storytelling commissions rooted in observation and patience.',
    deliverables: ['Documentary & travel essays', 'Architectural & environmental frames', 'Exhibition-grade prints & licensing'],
  },
];

export const BOOKING_SERVICES = [
  'Wedding',
  'Pre-Wedding',
  'Portrait',
  'Nature',
  'Product',
  'Street',
  'Political/Event',
  'Other',
] as const;

export type BookingServiceOption = (typeof BOOKING_SERVICES)[number];

export function buildWhatsAppBookingUrl(details: {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  location: string;
  duration: string;
  budget?: string;
  message?: string;
  referenceCode?: string;
}): string {
  const lines = [
    `Hello Sanchay (${STUDIO_CONFIG.brandLower}), I would like to enquire about a photography shoot.`,
    '',
    details.referenceCode ? `Enquiry Ref: ${details.referenceCode}` : null,
    `Name: ${details.fullName}`,
    `Phone: ${details.phone}`,
    `Email: ${details.email}`,
    `Service: ${details.service}`,
    `Preferred Date: ${details.preferredDate}`,
    `Location: ${details.location}`,
    `Duration: ${details.duration}`,
    details.budget ? `Estimated Budget: ${details.budget}` : null,
    details.message ? `Notes: ${details.message}` : null,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${STUDIO_CONFIG.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppQuickUrl(customText?: string): string {
  const text =
    customText ||
    `Hello Sanchay (${STUDIO_CONFIG.brandLower}), I visited your portfolio website and would love to discuss a photography shoot.`;
  return `https://wa.me/${STUDIO_CONFIG.phoneRaw}?text=${encodeURIComponent(text)}`;
}
