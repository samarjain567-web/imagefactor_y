import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Instagram, Menu, Phone, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studio';
import { PORTFOLIO_CATEGORIES } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioDropdown, setPortfolioDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setPortfolioDropdown(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const isPortfolioActive = location.pathname.startsWith('/portfolio');

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#0D0D0C]/90 py-3.5 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#0D0D0C]/85 via-[#0D0D0C]/45 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Wordmark + Availability indicator */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="font-serif text-lg tracking-[0.22em] text-[#F4F1EA] transition-opacity hover:opacity-85 sm:text-xl"
            >
              {STUDIO_CONFIG.brandName}
            </Link>

            {STUDIO_CONFIG.availableForBookings && (
              <Link
                to="/book"
                className="hidden items-center gap-2 border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#9A9389] uppercase transition-colors hover:border-[#C69C6D]/50 hover:text-[#F4F1EA] lg:inline-flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{STUDIO_CONFIG.bookingStatusText}</span>
              </Link>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
            <Link
              to="/"
              className={`editorial-underline text-xs tracking-[0.18em] uppercase transition-colors ${
                location.pathname === '/' ? 'text-[#F4F1EA]' : 'text-[#9A9389] hover:text-[#F4F1EA]'
              }`}
            >
              Home
            </Link>

            {/* Portfolio with category dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPortfolioDropdown(true)}
              onMouseLeave={() => setPortfolioDropdown(false)}
            >
              <button
                type="button"
                onClick={() => handleSectionLink('portfolio')}
                aria-expanded={portfolioDropdown}
                className={`editorial-underline flex items-center gap-1 text-xs tracking-[0.18em] uppercase transition-colors ${
                  isPortfolioActive ? 'text-[#C69C6D]' : 'text-[#9A9389] hover:text-[#F4F1EA]'
                }`}
              >
                <span>Portfolio</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-300 ${
                    portfolioDropdown ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {portfolioDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22 }}
                    className="absolute top-full left-0 w-64 pt-3"
                  >
                    <div className="border border-white/12 bg-[#141412]/98 p-2 shadow-2xl backdrop-blur-lg">
                      {PORTFOLIO_CATEGORIES.map((cat, index) => (
                        <Link
                          key={cat.slug}
                          to={cat.route}
                          className={`group flex items-center justify-between px-3 py-2.5 text-xs tracking-[0.14em] uppercase transition-colors ${
                            location.pathname === cat.route
                              ? 'bg-white/[0.06] text-[#C69C6D]'
                              : 'text-[#F4F1EA]/85 hover:bg-white/[0.04] hover:text-[#F4F1EA]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="font-mono text-[10px] text-[#9A9389]">
                              0{index + 1}
                            </span>
                            <span>{cat.shortName}</span>
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#9A9389] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => handleSectionLink('services')}
              className="editorial-underline text-xs tracking-[0.18em] text-[#9A9389] uppercase transition-colors hover:text-[#F4F1EA]"
            >
              Services
            </button>

            <Link
              to="/about"
              className={`editorial-underline text-xs tracking-[0.18em] uppercase transition-colors ${
                location.pathname === '/about'
                  ? 'text-[#C69C6D]'
                  : 'text-[#9A9389] hover:text-[#F4F1EA]'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`editorial-underline text-xs tracking-[0.18em] uppercase transition-colors ${
                location.pathname === '/contact'
                  ? 'text-[#C69C6D]'
                  : 'text-[#9A9389] hover:text-[#F4F1EA]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action: Prominent Book a Shoot CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden border border-[#F4F1EA]/30 bg-[#F4F1EA] px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-all hover:border-[#C69C6D] hover:bg-[#C69C6D] hover:text-[#0D0D0C] sm:inline-flex"
            >
              Book a Shoot
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-[#F4F1EA] transition-colors hover:border-[#C69C6D] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#0D0D0C] px-6 pt-24 pb-8 md:hidden"
          >
            <div className="space-y-8">
              <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#9A9389] uppercase">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    STUDIO_CONFIG.availableForBookings ? 'bg-emerald-400' : 'bg-[#C69C6D]'
                  }`}
                />
                <span>
                  {STUDIO_CONFIG.availableForBookings
                    ? STUDIO_CONFIG.bookingStatusText
                    : STUDIO_CONFIG.unavailableStatusText}
                </span>
              </div>

              <nav className="flex flex-col space-y-4" aria-label="Mobile Navigation">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'Book a Shoot', to: '/book' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.35 }}
                  >
                    <Link
                      to={item.to}
                      className="block font-serif text-3xl tracking-wide text-[#F4F1EA] transition-colors hover:text-[#C69C6D]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.24, duration: 0.35 }}
                >
                  <button
                    type="button"
                    onClick={() => handleSectionLink('services')}
                    className="block font-serif text-3xl tracking-wide text-[#F4F1EA] transition-colors hover:text-[#C69C6D]"
                  >
                    Services
                  </button>
                </motion.div>
              </nav>

              <div className="border-t border-white/10 pt-6">
                <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#9A9389] uppercase">
                  Portfolio Galleries
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={cat.route}
                      className="border border-white/10 px-3 py-2.5 text-xs tracking-[0.14em] text-[#F4F1EA]/90 uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                    >
                      {cat.shortName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#9A9389]">
                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="flex items-center gap-2 text-[#F4F1EA] hover:text-[#C69C6D]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C69C6D]" />
                  <span>{STUDIO_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#F4F1EA] hover:text-[#C69C6D]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C69C6D]" />
                  <span>{STUDIO_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
