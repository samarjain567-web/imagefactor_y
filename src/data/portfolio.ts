import { scannedCategoryImages } from 'virtual:portfolio-images';

/**
 * ============================================================================
 * CENTRAL PORTFOLIO DATA FILE — IMAGEFACTOR_Y
 * ============================================================================
 * HOW TO ADD OR REPLACE PHOTOGRAPHS WITHOUT EDITING PAGE COMPONENTS:
 *
 * 1. Drop your JPG, JPEG, PNG, or WEBP files into the corresponding folder:
 *      - /public/images/wedding/
 *      - /public/images/portrait/
 *      - /public/images/nature/
 *      - /public/images/product/
 *      - /public/images/street/
 *      - /public/images/political/
 *
 * 2. Our Vite plugin (`virtual:portfolio-images`) automatically detects every
 *    image file in those folders! Any new file added to a folder will appear
 *    automatically in that category's gallery.
 *
 * 3. Optional: To give a newly added photograph a custom title, caption, or
 *    aspect hint, add an entry under that file's decoded filename in
 *    `PHOTO_METADATA` below.
 * ============================================================================
 */

export type CategorySlug =
  | 'wedding'
  | 'portrait'
  | 'nature'
  | 'product'
  | 'street'
  | 'political';

export interface PortfolioPhoto {
  id: string;
  src: string;
  filename: string;
  category: CategorySlug;
  title: string;
  caption: string;
  aspectHint?: 'portrait' | 'landscape' | 'tall';
}

export interface PortfolioCategory {
  slug: CategorySlug;
  route: `/portfolio/${CategorySlug}`;
  name: string;
  shortName: string;
  bookingService: string;
  tagline: string;
  shortDescription: string;
  editorialIntro: string;
  heroImage: string;
  featuredImage: string;
  toneNote: string;
  focusKeywords: string[];
  related: CategorySlug[];
}

interface PhotoMetaEntry {
  title: string;
  caption: string;
  aspectHint?: 'portrait' | 'landscape' | 'tall';
}

const PHOTO_METADATA: Record<CategorySlug, Record<string, PhotoMetaEntry>> = {
  wedding: {
    'WhatsApp Image 2026-12-15 at 23.35.24 (1).jpeg': {
      title: 'Stillness by the Lake',
      caption: 'Quiet melody on the water’s edge — an unhurried pre-wedding portrait in Udaipur light.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.35.25 (1).jpeg': {
      title: 'Crimson & Ivory Vows',
      caption: 'Timeless bridal silhouette and embroidered velvet held in an unguarded glance.',
      aspectHint: 'tall',
    },
    'WhatsApp Image 2026-12-15 at 23.35.24 (2).jpeg': {
      title: 'Garden Whisper',
      caption: 'Soft afternoon greens framing an intimate celebration moment.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.35.25.jpeg': {
      title: 'Golden Hour Veil',
      caption: 'Warm amber backlight settling over silk, jasmine, and quiet joy.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.35.24.jpeg': {
      title: 'Carved Stone & Celebration',
      caption: 'Heritage temple architecture anchoring a candid couple frame.',
      aspectHint: 'landscape',
    },
    'WhatsApp Image 2026-12-15 at 23.35.23.jpeg': {
      title: 'On the Steps — Behind the Frame',
      caption: 'Pre-wedding story unfolding across terracotta steps and morning light.',
      aspectHint: 'tall',
    },
  },
  portrait: {
    'WhatsApp Image 2026-12-15 at 23.04.40 (1).jpeg': {
      title: 'Monsoon Solitude',
      caption: 'Silk drape, rain-damp asphalt, and quiet defiance beneath misty green canopies.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.04.40.jpeg': {
      title: 'Cobalt & Crimson Visor',
      caption: 'Dual-tone gel study capturing fierce focus behind rain-flecked glass.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.04.41.jpeg': {
      title: 'Dappled Canopy',
      caption: 'Natural leaf shadows resting softly across an unscripted outdoor portrait.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.05.41.jpeg': {
      title: 'Linen & Wildflowers I',
      caption: 'Conceptual editorial portrait by the water — stillness, texture, and bloom.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.06.16.jpeg': {
      title: 'Linen & Wildflowers II',
      caption: 'Intimate study of woven gauze, small blossoms, and quiet tension.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.06.16 (1).jpeg': {
      title: 'Chiaroscuro Study',
      caption: 'Sculpted directional light emerging from deep obsidian shadow.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.04.53.jpeg': {
      title: 'Weightless Horizon',
      caption: 'High-key minimalist movement study suspended against open sky.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.04.41 (1).jpeg': {
      title: 'Behind the Viewfinder',
      caption: 'Sanchay Verma framing a story — the eye behind IMAGEFACTOR_Y.',
      aspectHint: 'landscape',
    },
  },
  nature: {
    'WhatsApp Image 2026-12-15 at 23.56.32 (1).jpeg': {
      title: 'Flight at Amber Tide',
      caption: 'A murmuration skimming sunlit waters beneath storm-rimmed clouds.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.56.32.jpeg': {
      title: 'Morning Mist & Companions',
      caption: 'Golden haze filtering through old park boughs at dawn.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.56.32 (2).jpeg': {
      title: 'Rosewood Dusk Silhouette',
      caption: 'Bare winter branches etched cleanly against a fading coral sky.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.56.33.jpeg': {
      title: 'Solitary Neem at Sundown',
      caption: 'Quiet rural horizon where one lone bird watches the dusk settle.',
      aspectHint: 'tall',
    },
    'WhatsApp Image 2026-12-15 at 23.56.32 (3).jpeg': {
      title: 'Alleyway Sunbeam',
      caption: 'Warm afternoon light resting on a watchful neighborhood cat.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.56.31.jpeg': {
      title: 'Electric Dusk Horizon',
      caption: 'High-voltage twilight clouds ablaze over evening fields.',
      aspectHint: 'tall',
    },
  },
  product: {
    'WhatsApp Image 2026-12-16 at 00.06.36 (1).jpeg': {
      title: 'Crimson & Script',
      caption: 'Deep-toned cherries composed atop archival handwritten correspondence.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-16 at 00.06.36.jpeg': {
      title: 'Morning Chai & Chiaroscuro',
      caption: 'Refracted glass light, autumn leaf, and warm wood grain.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-16 at 00.06.36 (2).jpeg': {
      title: 'Cobalt Grain Cascade',
      caption: 'High-speed macro stillness capturing fine crystal grains mid-fall.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-16 at 00.06.35.jpeg': {
      title: 'Embossed Indigo Folio',
      caption: 'Hand-tooled leather journal and antique brass clasp in soft daylight.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-16 at 00.06.35 (2).jpeg': {
      title: 'Lilac Industrial Minimal',
      caption: 'Monochrome packaging paired with matte lavender hardware.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-16 at 00.06.35 (1).jpeg': {
      title: 'Optic Macro Detail',
      caption: 'Precision multi-lens geometry rendered in soft studio reflections.',
      aspectHint: 'portrait',
    },
  },
  street: {
    'WhatsApp Image 2026-12-15 at 23.09.45.jpeg': {
      title: 'Crimson Turban & Smoke',
      caption: 'Deep lines of lived experience traced in drifting street smoke.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.09.45 (1).jpeg': {
      title: 'Morning Headlines by the Fire',
      caption: 'Winter warmth and quiet concentration at a roadside embers circle.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.09.45 (2).jpeg': {
      title: 'Everyday Hero',
      caption: 'Monochrome gaze peeking over an inflatable toy on dusty pavement.',
      aspectHint: 'tall',
    },
    'WhatsApp Image 2026-12-15 at 23.09.46.jpeg': {
      title: 'Before the Shutters Rise',
      caption: 'Patience and dignity framed against corrugated steel lines.',
      aspectHint: 'portrait',
    },
    'WhatsApp Image 2026-12-15 at 23.09.46 (1).jpeg': {
      title: 'Miles Carried',
      caption: 'Raw texture of dust, calluses, and rest along the thoroughfare.',
      aspectHint: 'landscape',
    },
  },
  political: {
    'WhatsApp Image 2026-12-15 at 23.19.31.jpeg': {
      title: 'Evening Public Gathering',
      caption: 'Candid exchange of greetings amidst an open-air public reception.',
      aspectHint: 'landscape',
    },
    'WhatsApp Image 2026-12-15 at 23.19.31 (1).jpeg': {
      title: 'Roundtable Briefing',
      caption: 'Focused deliberation during an official administrative review.',
      aspectHint: 'landscape',
    },
    'WhatsApp Image 2026-12-15 at 23.19.30.jpeg': {
      title: 'Youth & Civic Dialogue',
      caption: 'Public interaction and student felicitation on the sidelines of an event.',
      aspectHint: 'landscape',
    },
    'WhatsApp Image 2026-12-15 at 23.19.30 (1).jpeg': {
      title: 'Official Courtesy Call',
      caption: 'Formal diplomatic welcome documented with editorial restraint.',
      aspectHint: 'landscape',
    },
  },
};

const encodeImg = (category: CategorySlug, filename: string) =>
  `/images/${category}/${encodeURIComponent(filename)}`;

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    slug: 'wedding',
    route: '/portfolio/wedding',
    name: 'Wedding Photography',
    shortName: 'Wedding',
    bookingService: 'Wedding',
    tagline: 'Emotions, vows & unguarded celebrations',
    shortDescription:
      'Intimate rituals, quiet glances, and heirloom couple portraits shaped in natural light.',
    editorialIntro:
      'Every wedding carries a rhythm of its own — the hush before the ceremony, the warmth of shared laughter, and the fleeting gestures between loved ones. These frames preserve celebration without staging its soul.',
    heroImage: encodeImg('wedding', 'WhatsApp Image 2026-12-15 at 23.35.24 (1).jpeg'),
    featuredImage: encodeImg('wedding', 'WhatsApp Image 2026-12-15 at 23.35.25 (1).jpeg'),
    toneNote: 'Intimate · Ceremonial · Timeless',
    focusKeywords: ['Ceremonies', 'Candid Moments', 'Couples', 'Traditions', 'Pre-Wedding'],
    related: ['portrait', 'street', 'nature'],
  },
  {
    slug: 'portrait',
    route: '/portfolio/portrait',
    name: 'Portrait Photography',
    shortName: 'Portrait',
    bookingService: 'Portrait',
    tagline: 'Character, sculpted shadow & quiet presence',
    shortDescription:
      'Expressive individual, conceptual, fashion, and environmental portraits built around human presence.',
    editorialIntro:
      'A portrait is an encounter before it is a photograph. Whether working with sculpted studio shadow, gelled reflections, or misty forest light, each session seeks the honest stillness beneath the pose.',
    heroImage: encodeImg('portrait', 'WhatsApp Image 2026-12-15 at 23.04.40 (1).jpeg'),
    featuredImage: encodeImg('portrait', 'WhatsApp Image 2026-12-15 at 23.04.40.jpeg'),
    toneNote: 'Expressive · Conceptual · Sculpted Light',
    focusKeywords: ['Individual Portraits', 'Creative Lighting', 'Editorial Fashion', 'Environmental'],
    related: ['street', 'wedding', 'product'],
  },
  {
    slug: 'nature',
    route: '/portfolio/nature',
    name: 'Nature Photography',
    shortName: 'Nature',
    bookingService: 'Nature',
    tagline: 'Atmosphere, horizons & living quietude',
    shortDescription:
      'Dusk skies, morning mist, birds in flight, and natural textures observed in patient silence.',
    editorialIntro:
      'Nature never asks to be rushed. From birds sweeping over amber waters to the first warm rays cutting through park mist, these frames celebrate quiet atmospheric shifts and organic stillness.',
    heroImage: encodeImg('nature', 'WhatsApp Image 2026-12-15 at 23.56.32 (1).jpeg'),
    featuredImage: encodeImg('nature', 'WhatsApp Image 2026-12-15 at 23.56.32.jpeg'),
    toneNote: 'Atmospheric · Scenic · Patient',
    focusKeywords: ['Landscapes', 'Wildlife', 'Skies & Dusk', 'Natural Textures'],
    related: ['street', 'portrait', 'product'],
  },
  {
    slug: 'product',
    route: '/portfolio/product',
    name: 'Product Photography',
    shortName: 'Product',
    bookingService: 'Product',
    tagline: 'Tactile objects, mood & purposeful form',
    shortDescription:
      'Commercial still-life, macro detail, and editorial brand compositions with crafted shadow.',
    editorialIntro:
      'Objects carry mood when light is treated with intention. From high-contrast chiaroscuro tabletop stories to crisp macro lens studies, every composition invites the viewer to feel texture before reading a label.',
    heroImage: encodeImg('product', 'WhatsApp Image 2026-12-16 at 00.06.36 (1).jpeg'),
    featuredImage: encodeImg('product', 'WhatsApp Image 2026-12-16 at 00.06.36.jpeg'),
    toneNote: 'Tactile · Chiaroscuro · Commercial',
    focusKeywords: ['Brand Still Life', 'Macro Detail', 'Studio Lighting', 'Editorial Styling'],
    related: ['portrait', 'nature', 'wedding'],
  },
  {
    slug: 'street',
    route: '/portfolio/street',
    name: 'Street Photography',
    shortName: 'Street',
    bookingService: 'Street',
    tagline: 'Unfiltered life, grit & human resilience',
    shortDescription:
      'Candid street portraits, monochrome moments, texture, and everyday stories from the thoroughfare.',
    editorialIntro:
      'The street offers no second take. These photographs observe the quiet dignity, winter mornings, weathered hands, and unscripted encounters that define everyday public life.',
    heroImage: encodeImg('street', 'WhatsApp Image 2026-12-15 at 23.09.45.jpeg'),
    featuredImage: encodeImg('street', 'WhatsApp Image 2026-12-15 at 23.09.45 (1).jpeg'),
    toneNote: 'Candid · Documentary · Humanist',
    focusKeywords: ['Urban Life', 'Candid Portraits', 'Culture', 'Monochrome'],
    related: ['political', 'portrait', 'nature'],
  },
  {
    slug: 'political',
    route: '/portfolio/political',
    name: 'Political Photography',
    shortName: 'Political',
    bookingService: 'Political/Event',
    tagline: 'Public life documented with factual clarity',
    shortDescription:
      'Documentary coverage of public figures, civic engagements, roundtables, and official gatherings.',
    editorialIntro:
      'Public events demand an observant, impartial eye. Presented in an editorial and factual documentary style, this series records civic meetings, public greetings, and leadership moments as they happen.',
    heroImage: encodeImg('political', 'WhatsApp Image 2026-12-15 at 23.19.31.jpeg'),
    featuredImage: encodeImg('political', 'WhatsApp Image 2026-12-15 at 23.19.31 (1).jpeg'),
    toneNote: 'Editorial · Factual · Documentary',
    focusKeywords: ['Public Events', 'Leadership Briefings', 'Civic Gatherings', 'Press Coverage'],
    related: ['street', 'portrait', 'wedding'],
  },
];

function formatFallbackTitle(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '');
  return withoutExt.replace(/[-_]+/g, ' ').trim();
}

/**
 * Builds the full, ordered photo list for a given category by combining the
 * auto-detected files from `/public/images/<category>/` with curated metadata.
 * Every image present in the folder is guaranteed to appear in the gallery.
 */
export function getPhotosForCategory(slug: CategorySlug): PortfolioPhoto[] {
  const scannedUrls = scannedCategoryImages[slug] ?? [];
  const metaMap = PHOTO_METADATA[slug] ?? {};

  // Keep curated ordering first, then append any newly uploaded files automatically
  const curatedOrder = Object.keys(metaMap);
  const decodedEntries = scannedUrls.map((url) => {
    const rawName = url.split('/').pop() ?? '';
    const filename = decodeURIComponent(rawName);
    return { url, filename };
  });

  decodedEntries.sort((a, b) => {
    const idxA = curatedOrder.indexOf(a.filename);
    const idxB = curatedOrder.indexOf(b.filename);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.filename.localeCompare(b.filename, undefined, { numeric: true });
  });

  return decodedEntries.map(({ url, filename }, index) => {
    const meta = metaMap[filename];
    return {
      id: `${slug}-${index + 1}`,
      src: url,
      filename,
      category: slug,
      title: meta?.title ?? formatFallbackTitle(filename),
      caption: meta?.caption ?? `Original ${slug} frame by Sanchay Verma — IMAGEFACTOR_Y.`,
      aspectHint: meta?.aspectHint,
    };
  });
}

export function getCategoryBySlug(slug: string | undefined): PortfolioCategory | undefined {
  return PORTFOLIO_CATEGORIES.find((cat) => cat.slug === slug);
}

/**
 * Curated high-resolution hero slides for the homepage full-screen slideshow.
 * Every slide is an original photograph from the studio's folders.
 */
export const HERO_SLIDES = [
  {
    src: encodeImg('portrait', 'WhatsApp Image 2026-12-15 at 23.04.40 (1).jpeg'),
    category: 'Portrait Photography',
    route: '/portfolio/portrait',
    caption: 'Monsoon Solitude — Portrait Series',
  },
  {
    src: encodeImg('street', 'WhatsApp Image 2026-12-15 at 23.09.45.jpeg'),
    category: 'Street Photography',
    route: '/portfolio/street',
    caption: 'Crimson Turban & Smoke — Street Essay',
  },
  {
    src: encodeImg('wedding', 'WhatsApp Image 2026-12-15 at 23.35.24 (1).jpeg'),
    category: 'Wedding Photography',
    route: '/portfolio/wedding',
    caption: 'Stillness by the Lake — Wedding Stories',
  },
  {
    src: encodeImg('nature', 'WhatsApp Image 2026-12-15 at 23.56.32 (1).jpeg'),
    category: 'Nature Photography',
    route: '/portfolio/nature',
    caption: 'Flight at Amber Tide — Nature Study',
  },
  {
    src: encodeImg('product', 'WhatsApp Image 2026-12-16 at 00.06.36 (1).jpeg'),
    category: 'Product Photography',
    route: '/portfolio/product',
    caption: 'Crimson & Script — Still Life',
  },
] as const;

/**
 * Curated rotating "Featured Frame of the Moment" showcase on the homepage.
 */
export const FEATURED_EXHIBITION_FRAMES = [
  {
    src: encodeImg('portrait', 'WhatsApp Image 2026-12-15 at 23.04.40.jpeg'),
    title: 'Cobalt & Crimson Visor',
    category: 'Portrait',
    route: '/portfolio/portrait',
    note: 'Dual-tone gel study — high contrast expression behind rain-flecked visor glass.',
  },
  {
    src: encodeImg('street', 'WhatsApp Image 2026-12-15 at 23.09.45 (1).jpeg'),
    title: 'Morning Headlines by the Fire',
    category: 'Street',
    route: '/portfolio/street',
    note: 'Candid winter dawn frame capturing warmth, newsprint, and quiet focus.',
  },
  {
    src: encodeImg('product', 'WhatsApp Image 2026-12-16 at 00.06.36.jpeg'),
    title: 'Morning Chai & Chiaroscuro',
    category: 'Product',
    route: '/portfolio/product',
    note: 'Natural window light refracting through glass onto aged timber and letter script.',
  },
  {
    src: encodeImg('nature', 'WhatsApp Image 2026-12-15 at 23.56.32.jpeg'),
    title: 'Morning Mist & Companions',
    category: 'Nature',
    route: '/portfolio/nature',
    note: 'Early light streaming through canopy haze across a quiet morning park.',
  },
] as const;
