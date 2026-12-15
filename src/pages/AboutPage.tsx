import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Instagram, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { STUDIO_CONFIG } from '../config/studio';
import { PORTFOLIO_CATEGORIES } from '../data/portfolio';

export function AboutPage() {
  return (
    <div className="bg-[#0D0D0C] text-[#F4F1EA]">
      <PageMeta
        title="About Sanchay Verma — IMAGEFACTOR_Y"
        description="Meet Sanchay Verma, the photographer behind IMAGEFACTOR_Y. Explore his photography philosophy, creative approach, and genres."
      />

      {/* Intro Hero */}
      <section className="border-b border-white/10 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="grid items-center gap-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.24em] text-[#C69C6D] uppercase">
                About The Photographer · {STUDIO_CONFIG.brandName}
              </p>
              <h1 className="mt-4 font-serif text-5xl leading-[1.03] font-normal sm:text-6xl">
                {STUDIO_CONFIG.photographer}
              </h1>
              <p className="mt-6 font-serif text-2xl leading-snug text-[#F4F1EA]/90 italic sm:text-3xl">
                &ldquo;I&apos;m Sanchay Verma, the photographer behind imagefactor_y. I believe
                photography is more than capturing an image; it&apos;s about preserving emotions,
                perspectives and stories through a single frame.&rdquo;
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Book a Shoot</span>
                </Link>
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C69C6D]" />
                  <span>{STUDIO_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-white/12 bg-[#141412]">
                <img
                  src={STUDIO_CONFIG.photographerPortrait.src}
                  alt={STUDIO_CONFIG.photographerPortrait.alt}
                  className="block h-auto w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                  <span>{STUDIO_CONFIG.photographer}</span>
                  <span>{STUDIO_CONFIG.brandName}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & Creative Approach — Warm Paper Section */}
      <section className="bg-[#F4F1EA] py-20 text-[#171614] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#6E6860] uppercase">
                01 · Photography Philosophy
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Presence Over Performance
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#3F3B35]">
                Every compelling photograph starts with listening. Before raising the camera, Sanchay
                focuses on understanding the atmosphere of the space, the rhythm of the people in it,
                and the natural direction of light.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#3F3B35]">
                Rather than forcing artificial templates, <span className="font-medium">imagefactor_y</span>{' '}
                balances quiet documentary patience with deliberate editorial framing—allowing real emotion
                to stay intact.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#6E6860] uppercase">
                02 · Creative Approach
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Light, Texture &amp; Restraint
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#3F3B35]">
                Whether documenting an intimate wedding ritual, shaping dual-tone gel lighting in a
                portrait session, composing tactile still life for a brand, or covering civic gatherings
                with factual restraint, the camera remains attentive to shadow, texture, and timing.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#171614]/15 pt-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#6E6860] uppercase">
                    Visual Signature
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#171614]">
                    Natural light, sculpted chiaroscuro &amp; candid framing
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#6E6860] uppercase">
                    Post-Production
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#171614]">
                    Tonal depth, archival color discipline &amp; zero over-processing
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Genres Covered */}
      <section className="bg-[#0D0D0C] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#C69C6D] uppercase">
                  03 · Types of Photography Covered
                </p>
                <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                  Six Lenses, One Studio
                </h2>
              </div>
              <Link
                to="/contact"
                className="editorial-underline font-mono text-xs tracking-[0.18em] text-[#9A9389] uppercase hover:text-[#F4F1EA]"
              >
                Discuss a Custom Commission
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CATEGORIES.map((category, idx) => (
              <Reveal key={category.slug} delay={idx * 0.05}>
                <Link
                  to={category.route}
                  className="group flex h-full flex-col justify-between border border-white/10 bg-[#141412] p-6 transition-colors hover:border-[#C69C6D]/50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#C69C6D]">
                        0{idx + 1}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#9A9389] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C69C6D]" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-normal text-[#F4F1EA]">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9389]">
                      {category.shortDescription}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.16em] text-[#9A9389] uppercase">
                    {category.toneNote}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking CTA */}
      <section className="border-t border-white/10 bg-[#141412] py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#C69C6D] uppercase">
            Work Together
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
            Let&apos;s Frame Your Next Story
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#9A9389]">
            Available for weddings, editorial portraits, brand campaigns, street essays, and event
            documentation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D]"
            >
              <span>Book a Shoot</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={STUDIO_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C69C6D]" />
              <span>{STUDIO_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
