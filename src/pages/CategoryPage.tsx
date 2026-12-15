import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Calendar } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { MasonryGallery } from '../components/MasonryGallery';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import {
  PORTFOLIO_CATEGORIES,
  getCategoryBySlug,
  getPhotosForCategory,
  type CategorySlug,
} from '../data/portfolio';

export function CategoryPage({ forcedSlug }: { forcedSlug?: CategorySlug }) {
  const params = useParams<{ category?: string }>();
  const slug = forcedSlug ?? params.category;
  const category = getCategoryBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!category) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0D0D0C] px-5 pt-28 text-center text-[#F4F1EA]">
        <PageMeta
          title="Collection Not Found — IMAGEFACTOR_Y"
          description="Explore photography portfolios by Sanchay Verma at IMAGEFACTOR_Y."
        />
        <p className="font-mono text-xs tracking-[0.24em] text-[#C69C6D] uppercase">404 · Exhibition</p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl">Collection Not Found</h1>
        <p className="mt-3 max-w-md text-sm text-[#9A9389]">
          This photography archive does not exist. Explore one of our curated collections below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={cat.route}
              className="border border-white/15 px-4 py-2 text-xs tracking-[0.16em] uppercase hover:border-[#C69C6D] hover:text-[#C69C6D]"
            >
              {cat.shortName}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const photos = getPhotosForCategory(category.slug);
  const relatedCategories = category.related
    .map((relSlug) => PORTFOLIO_CATEGORIES.find((c) => c.slug === relSlug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="bg-[#0D0D0C] text-[#F4F1EA]">
      <PageMeta
        title={`${category.name} — IMAGEFACTOR_Y | Sanchay Verma`}
        description={`${category.shortDescription} Explore the ${category.name.toLowerCase()} gallery by Sanchay Verma (IMAGEFACTOR_Y).`}
      />

      {/* =====================================================================
          CATEGORY HERO — Tailored to preserve image aspect ratio cleanly
      ===================================================================== */}
      <section className="relative overflow-hidden border-b border-white/10 pt-28 pb-16 sm:pt-36 sm:pb-24">
        {/* Soft ambient backdrop using category hero image */}
        <div className="pointer-events-none absolute inset-0 opacity-20 blur-2xl">
          <img
            src={category.heroImage}
            alt=""
            className="h-full w-full scale-110 object-cover"
            aria-hidden="true"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D0D0C]/85 via-[#0D0D0C]/75 to-[#0D0D0C]" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/#portfolio"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#9A9389] uppercase transition-colors hover:text-[#F4F1EA]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#C69C6D]" />
              <span>All Collections</span>
            </Link>

            <span className="font-mono text-[11px] tracking-[0.22em] text-[#C69C6D] uppercase">
              {category.toneNote}
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <p className="font-mono text-xs tracking-[0.22em] text-[#9A9389] uppercase">
                Exhibition · {String(photos.length).padStart(2, '0')} Original Plates
              </p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-normal sm:text-6xl lg:text-7xl">
                {category.name}
              </h1>
              <p className="mt-3 font-serif text-xl italic text-[#C69C6D] sm:text-2xl">
                {category.tagline}
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#F4F1EA]/80 sm:text-base">
                {category.editorialIntro}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {category.focusKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#9A9389] uppercase"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to={`/book?service=${encodeURIComponent(category.bookingService)}`}
                  className="inline-flex items-center gap-2.5 border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book {category.shortName} Shoot</span>
                </Link>

                {photos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <span>Open Slideshow</span>
                  </button>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                data-cursor="VIEW"
                className="group relative block w-full overflow-hidden border border-white/12 bg-[#141412] text-left"
              >
                <img
                  src={category.heroImage}
                  alt={category.name}
                  className="mx-auto max-h-[580px] w-full object-contain bg-[#111110] transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          RESPONSIVE MASONRY & EDITORIAL GALLERY
      ===================================================================== */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        {photos.length > 0 ? (
          <MasonryGallery
            photos={photos}
            onSelectPhoto={(index) => setLightboxIndex(index)}
          />
        ) : (
          <div className="border border-white/10 bg-[#141412] p-12 text-center">
            <p className="font-serif text-2xl">No photographs added to this folder yet.</p>
            <p className="mt-2 text-sm text-[#9A9389]">
              Add JPG, JPEG, PNG, or WEBP files to <code>/public/images/{category.slug}/</code>.
            </p>
          </div>
        )}
      </section>

      {/* =====================================================================
          SERVICE BOOKING CTA BAND
      ===================================================================== */}
      <section className="border-y border-white/10 bg-[#161614] py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#C69C6D] uppercase">
              Commission Sanchay Verma
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
              Planning a {category.shortName} Shoot?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#9A9389]">
              Share your dates, location, and creative vision. Enquiries can be submitted directly and
              followed up on WhatsApp with one click.
            </p>
          </div>
          <Link
            to={`/book?service=${encodeURIComponent(category.bookingService)}`}
            className="inline-flex shrink-0 items-center gap-2.5 border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-4 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D]"
          >
            <span>Book {category.shortName} Photography</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* =====================================================================
          RELATED PHOTOGRAPHY CATEGORIES
      ===================================================================== */}
      <section className="bg-[#F4F1EA] py-20 text-[#171614] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between border-b border-[#171614]/15 pb-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#6E6860] uppercase">
                  Continue Exploring
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
                  Related Categories
                </h2>
              </div>
              <Link
                to="/#portfolio"
                className="editorial-underline font-mono text-xs tracking-[0.16em] text-[#171614] uppercase"
              >
                View All 06
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {relatedCategories.map((rel, idx) => (
              <Reveal key={rel.slug} delay={idx * 0.06}>
                <Link to={rel.route} data-cursor="EXPLORE" className="group block">
                  <div className="aspect-[4/3] overflow-hidden border border-[#171614]/12 bg-[#EAE4D7]">
                    <img
                      src={rel.featuredImage}
                      alt={rel.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-[#171614] group-hover:text-[#8A6238]">
                        {rel.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#6E6860]">{rel.tagline}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#171614] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Exhibition Lightbox */}
      <Lightbox
        photos={photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        bookingService={category.bookingService}
      />
    </div>
  );
}
