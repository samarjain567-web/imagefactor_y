import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Expand } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { Lightbox } from '../components/Lightbox';
import { SERVICE_OFFERINGS, STUDIO_CONFIG, buildWhatsAppQuickUrl } from '../config/studio';
import {
  FEATURED_EXHIBITION_FRAMES,
  HERO_SLIDES,
  PORTFOLIO_CATEGORIES,
  getPhotosForCategory,
  type PortfolioPhoto,
} from '../data/portfolio';

export function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [featuredLightboxOpen, setFeaturedLightboxOpen] = useState<number | null>(null);
  const location = useLocation();

  // Handle hash navigation from other routes (/#portfolio, /#services)
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  // Subtle hero slideshow rotation
  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, []);

  // Featured photograph rotation on homepage
  useEffect(() => {
    const interval = window.setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % FEATURED_EXHIBITION_FRAMES.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  const currentHero = HERO_SLIDES[heroIndex];
  const currentFeatured = FEATURED_EXHIBITION_FRAMES[featuredIndex];

  const featuredPhotosForLightbox: PortfolioPhoto[] = FEATURED_EXHIBITION_FRAMES.map((frame, i) => ({
    id: `featured-${i}`,
    src: frame.src,
    filename: frame.title,
    category: 'portrait',
    title: frame.title,
    caption: `${frame.category} — ${frame.note}`,
  }));

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <PageMeta
        title="IMAGEFACTOR_Y — Sanchay Verma | Editorial Photography & Booking"
        description="Official photography portfolio and booking studio of Sanchay Verma (imagefactor_y). Exploring wedding, portrait, nature, product, street, and documentary political photography."
      />

      {/* =====================================================================
          B. HERO SECTION — Full-Screen Photographic Experience
      ===================================================================== */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#0D0D0C] pt-24 pb-14 sm:pb-20">
        {/* Background Slideshow */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentHero.src}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.62, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.35, ease: 'easeInOut' }, scale: { duration: 6.5, ease: 'easeOut' } }}
            className="absolute inset-0"
          >
            <img
              src={currentHero.src}
              alt={currentHero.caption}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Gradient Scrims */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0C] via-[#0D0D0C]/45 to-[#0D0D0C]/60" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0D0C]/80 via-[#0D0D0C]/25 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-[#C69C6D]" />
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#C69C6D] uppercase">
                  {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.photographer}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl leading-[0.98] font-normal tracking-tight text-[#F4F1EA] sm:text-7xl lg:text-[5.5rem]"
              >
                Every Frame Has A Story.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#F4F1EA]/80 sm:text-lg"
              >
                Capturing moments, emotions and perspectives that deserve to be remembered.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={scrollToPortfolio}
                  className="inline-flex items-center gap-2.5 border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-all hover:border-[#C69C6D] hover:bg-[#C69C6D]"
                >
                  <span>Explore Portfolio</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>

                <Link
                  to="/book"
                  className="inline-flex items-center gap-2.5 border border-[#F4F1EA]/40 bg-[#0D0D0C]/45 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F4F1EA] uppercase backdrop-blur-xs transition-all hover:border-[#C69C6D] hover:text-[#C69C6D]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#C69C6D]" />
                  <span>Book Your Shoot</span>
                </Link>
              </motion.div>
            </div>

            {/* Active Slide Metadata + Scroll Indicator */}
            <div className="flex items-end justify-between gap-6 lg:col-span-4 lg:flex-col lg:items-end">
              <div className="border-l border-white/20 pl-4 lg:border-r lg:border-l-0 lg:pr-4 lg:pl-0 lg:text-right">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#9A9389] uppercase">
                  Plate {String(heroIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
                </p>
                <Link
                  to={currentHero.route}
                  className="mt-1 inline-flex items-center gap-1.5 font-serif text-lg text-[#F4F1EA] transition-colors hover:text-[#C69C6D]"
                >
                  <span>{currentHero.caption}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <div className="mt-3 flex items-center gap-1.5 lg:justify-end">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`View hero slide ${idx + 1}: ${slide.category}`}
                      className={`h-1 transition-all duration-400 ${
                        idx === heroIndex ? 'w-7 bg-[#C69C6D]' : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToPortfolio}
                aria-label="Scroll to portfolio categories"
                className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#9A9389] uppercase transition-colors hover:text-[#F4F1EA] sm:inline-flex"
              >
                <span>Scroll</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                >
                  <ArrowDown className="h-3.5 w-3.5 text-[#C69C6D]" />
                </motion.span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          C. FEATURED WORK — Warm Archival Paper Editorial Grid
      ===================================================================== */}
      <section id="portfolio" className="bg-[#F4F1EA] py-24 text-[#171614] sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#171614]/12 pb-10 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.24em] text-[#6E6860] uppercase">
                  Curated Galleries · 06 Disciplines
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-tight font-normal sm:text-6xl">
                  Featured Work
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4E4A43]">
                Six distinct lenses on human emotion, atmosphere, and form. Select any collection to step into its
                dedicated exhibition gallery.
              </p>
            </div>
          </Reveal>

          {/* Asymmetrical Editorial Category Tiles */}
          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
            {PORTFOLIO_CATEGORIES.map((category, index) => {
              const count = getPhotosForCategory(category.slug).length;
              // Asymmetrical 12-col editorial cadence
              const isWide = index === 0 || index === 3 || index === 5;
              const colClass =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                  ? 'md:col-span-5 md:mt-16'
                  : index === 2
                  ? 'md:col-span-5'
                  : index === 3
                  ? 'md:col-span-7 md:-mt-8'
                  : index === 4
                  ? 'md:col-span-6'
                  : 'md:col-span-6 md:mt-12';

              return (
                <Reveal key={category.slug} delay={0.05 * (index % 3)} className={colClass}>
                  <Link
                    to={category.route}
                    data-cursor="EXPLORE"
                    className="group block focus:outline-none"
                  >
                    <div className="relative overflow-hidden border border-[#171614]/12 bg-[#EAE4D7]">
                      <div
                        className={`overflow-hidden ${
                          category.slug === 'political'
                            ? 'aspect-[16/11]'
                            : isWide
                            ? 'aspect-[4/3]'
                            : 'aspect-[4/5]'
                        }`}
                      >
                        <img
                          src={category.featuredImage}
                          alt={category.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="pointer-events-none absolute top-4 left-4 border border-[#F4F1EA]/30 bg-[#0D0D0C]/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F4F1EA] uppercase backdrop-blur-xs">
                        0{index + 1} · {String(count).padStart(2, '0')} Frames
                      </div>
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.2em] text-[#6E6860] uppercase">
                          {category.toneNote}
                        </p>
                        <h3 className="mt-1.5 font-serif text-3xl font-normal text-[#171614] transition-colors group-hover:text-[#8A6238]">
                          {category.name}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4E4A43]">
                          {category.shortDescription}
                        </p>
                      </div>

                      <span className="mt-2 inline-flex shrink-0 items-center gap-1.5 border border-[#171614]/25 px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] text-[#171614] uppercase transition-all group-hover:border-[#171614] group-hover:bg-[#171614] group-hover:text-[#F4F1EA]">
                        <span>Explore</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          INTERACTIVE FEATURED PHOTOGRAPH ROTATOR
      ===================================================================== */}
      <section className="border-y border-white/10 bg-[#141412] py-20 text-[#F4F1EA] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-mono text-[11px] tracking-[0.24em] text-[#C69C6D] uppercase">
                  Plate in Focus · Rotating Selection
                </p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFeatured.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 className="mt-4 font-serif text-4xl font-normal sm:text-5xl">
                      {currentFeatured.title}
                    </h2>
                    <p className="mt-2 font-mono text-xs tracking-[0.18em] text-[#9A9389] uppercase">
                      {currentFeatured.category} Series
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-[#F4F1EA]/75 sm:text-base">
                      {currentFeatured.note}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedIndex(
                        (prev) =>
                          (prev - 1 + FEATURED_EXHIBITION_FRAMES.length) %
                          FEATURED_EXHIBITION_FRAMES.length
                      )
                    }
                    aria-label="Previous featured frame"
                    className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F1EA] transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFeaturedIndex((prev) => (prev + 1) % FEATURED_EXHIBITION_FRAMES.length)
                    }
                    aria-label="Next featured frame"
                    className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F1EA] transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    to={currentFeatured.route}
                    className="ml-2 inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs tracking-[0.16em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <span>Open Collection</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden border border-white/10 bg-[#0D0D0C]">
                <AnimatePresence mode="wait">
                  <motion.button
                    key={currentFeatured.src}
                    type="button"
                    onClick={() => setFeaturedLightboxOpen(featuredIndex)}
                    data-cursor="VIEW"
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="group relative block w-full text-left"
                    aria-label={`Inspect ${currentFeatured.title} full screen`}
                  >
                    <img
                      src={currentFeatured.src}
                      alt={currentFeatured.title}
                      className="mx-auto max-h-[540px] w-full object-contain bg-[#0B0B0A]"
                    />
                    <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 border border-white/20 bg-[#0D0D0C]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#F4F1EA] uppercase backdrop-blur-xs transition-colors group-hover:border-[#C69C6D] group-hover:text-[#C69C6D]">
                      <Expand className="h-3 w-3" />
                      <span>Full View</span>
                    </span>
                  </motion.button>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          D. ABOUT PREVIEW — Behind Every Frame, There's A Perspective.
      ===================================================================== */}
      <section className="bg-[#0D0D0C] py-24 text-[#F4F1EA] sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden border border-white/12 bg-[#161614]">
                <img
                  src={STUDIO_CONFIG.photographerPortrait.src}
                  alt={STUDIO_CONFIG.photographerPortrait.alt}
                  loading="lazy"
                  className="block h-auto w-full object-cover"
                />
                <div className="border-t border-white/10 px-4 py-3 font-mono text-[11px] tracking-[0.18em] text-[#9A9389] uppercase">
                  {STUDIO_CONFIG.photographerPortrait.caption}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.24em] text-[#C69C6D] uppercase">
                The Photographer
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight font-normal sm:text-5xl">
                Behind Every Frame, There&apos;s A Perspective.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#F4F1EA]/80">
                I&apos;m <span className="text-[#F4F1EA] font-medium">Sanchay Verma</span>, the photographer
                behind <span className="font-mono text-sm text-[#C69C6D]">imagefactor_y</span>. I believe
                photography is more than capturing an image; it&apos;s about preserving emotions, perspectives
                and stories through a single frame.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9389] sm:text-base">
                Working across intimate weddings, expressive portraits, street life, commercial still life,
                natural landscapes, and documentary public events, my approach stays rooted in patience,
                natural observation, and honest visual storytelling.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D]"
                >
                  <span>About Me</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline font-mono text-xs tracking-[0.18em] text-[#9A9389] uppercase hover:text-[#F4F1EA]"
                >
                  Instagram {STUDIO_CONFIG.instagramHandle}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          E. SERVICES — Warm Stone Cream Editorial Index
      ===================================================================== */}
      <section id="services" className="bg-[#EAE4D7] py-24 text-[#171614] sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#171614]/15 pb-10 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.24em] text-[#6E6860] uppercase">
                  Commissions &amp; Bookings
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-tight font-normal sm:text-5xl">
                  Photography Services
                </h2>
              </div>
              <Link
                to="/book"
                className="inline-flex w-fit items-center gap-2 border border-[#171614] bg-[#171614] px-5 py-3 text-xs font-medium tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#8A6238] hover:bg-[#8A6238]"
              >
                <span>Enquire for a Shoot</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-[#171614]/15">
            {SERVICE_OFFERINGS.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.04}>
                <div className="grid items-start gap-6 py-9 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-1">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#6E6860]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-serif text-2xl font-normal sm:text-3xl">
                      {service.title}
                    </h3>
                  </div>

                  <div className="md:col-span-5">
                    <p className="text-sm leading-relaxed text-[#4E4A43]">{service.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="border border-[#171614]/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#4E4A43] uppercase"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:col-span-2 md:justify-end">
                    <Link
                      to={`/book?service=${encodeURIComponent(service.bookingValue)}`}
                      className="inline-flex items-center gap-1.5 border border-[#171614]/30 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#171614] uppercase transition-all hover:border-[#171614] hover:bg-[#171614] hover:text-[#F4F1EA]"
                    >
                      <span>Book</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          F. CONTACT CTA — Have A Story Worth Capturing?
      ===================================================================== */}
      <section className="bg-[#0D0D0C] py-28 text-[#F4F1EA] sm:py-36">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#C69C6D] uppercase">
              {STUDIO_CONFIG.availableForBookings
                ? STUDIO_CONFIG.bookingStatusText
                : STUDIO_CONFIG.unavailableStatusText}
            </p>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] font-normal sm:text-6xl lg:text-7xl">
              Have A Story Worth Capturing?
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base text-[#9A9389] sm:text-lg">
              Let&apos;s create something memorable together.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2.5 border border-[#F4F1EA] bg-[#F4F1EA] px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#0D0D0C] uppercase transition-all hover:border-[#C69C6D] hover:bg-[#C69C6D]"
              >
                <span>Book Your Shoot</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppQuickUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-white/20 px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
              >
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Lightbox for Featured Exhibition Rotator */}
      <Lightbox
        photos={featuredPhotosForLightbox}
        currentIndex={featuredLightboxOpen}
        onClose={() => setFeaturedLightboxOpen(null)}
        onNavigate={(idx) => setFeaturedLightboxOpen(idx)}
      />
    </div>
  );
}
