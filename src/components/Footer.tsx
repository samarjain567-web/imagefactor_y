import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { PORTFOLIO_CATEGORIES } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0D0D0C] text-[#F4F1EA]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-5">
            <Link to="/" className="font-serif text-2xl tracking-[0.22em] text-[#F4F1EA]">
              {STUDIO_CONFIG.brandName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9A9389]">
              Independent photography studio of <span className="text-[#F4F1EA]">{STUDIO_CONFIG.photographer}</span>.
              Preserving human stories, honest light, and unguarded moments across weddings, portraits, street,
              nature, commercial products, and public life.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a
                href={STUDIO_CONFIG.phoneHref}
                className="inline-flex w-fit items-center gap-2.5 text-[#F4F1EA]/90 transition-colors hover:text-[#C69C6D]"
              >
                <Phone className="h-4 w-4 text-[#C69C6D]" />
                <span>{STUDIO_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="inline-flex w-fit items-center gap-2.5 text-[#F4F1EA]/90 transition-colors hover:text-[#C69C6D]"
              >
                <Mail className="h-4 w-4 text-[#C69C6D]" />
                <span>{STUDIO_CONFIG.email}</span>
              </a>
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2.5 text-[#F4F1EA]/90 transition-colors hover:text-[#C69C6D]"
              >
                <Instagram className="h-4 w-4 text-[#C69C6D]" />
                <span>{STUDIO_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9A9389]" />
              </a>
            </div>
          </div>

          {/* Portfolios */}
          <div className="sm:col-span-6 lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#9A9389] uppercase">
              Portfolios
            </p>
            <ul className="mt-4 space-y-2.5">
              {PORTFOLIO_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={category.route}
                    className="editorial-underline text-sm text-[#F4F1EA]/80 transition-colors hover:text-[#F4F1EA]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Navigation */}
          <div className="sm:col-span-6 lg:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.24em] text-[#9A9389] uppercase">
              Studio &amp; Booking
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link to="/" className="editorial-underline text-sm text-[#F4F1EA]/80 hover:text-[#F4F1EA]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="editorial-underline text-sm text-[#F4F1EA]/80 hover:text-[#F4F1EA]">
                  About Sanchay Verma
                </Link>
              </li>
              <li>
                <Link to="/contact" className="editorial-underline text-sm text-[#F4F1EA]/80 hover:text-[#F4F1EA]">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/book" className="editorial-underline text-sm text-[#C69C6D] hover:text-[#F4F1EA]">
                  Book a Shoot
                </Link>
              </li>
            </ul>

            <div className="mt-7 border border-white/10 bg-white/[0.02] p-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9A9389] uppercase">
                Studio Status
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#F4F1EA]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    STUDIO_CONFIG.availableForBookings ? 'bg-emerald-400' : 'bg-[#C69C6D]'
                  }`}
                />
                <span>
                  {STUDIO_CONFIG.availableForBookings
                    ? STUDIO_CONFIG.bookingStatusText
                    : STUDIO_CONFIG.unavailableStatusText}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9A9389] sm:flex-row sm:items-center">
          <p>
            © {year} {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.photographer}. All original photographs reserved.
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase">
            Every Frame Has A Story.
          </p>
        </div>
      </div>
    </footer>
  );
}
