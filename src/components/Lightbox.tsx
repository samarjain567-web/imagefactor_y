import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, X } from 'lucide-react';
import type { PortfolioPhoto } from '../data/portfolio';

interface LightboxProps {
  photos: PortfolioPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
  bookingService?: string;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNavigate,
  bookingService,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);

  const isOpen = currentIndex !== null && photos[currentIndex] !== undefined;
  const activePhoto = isOpen ? photos[currentIndex] : null;

  const handlePrev = () => {
    if (currentIndex === null || photos.length === 0) return;
    onNavigate((currentIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (currentIndex === null || photos.length === 0) return;
    onNavigate((currentIndex + 1) % photos.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  return (
    <AnimatePresence>
      {isOpen && activePhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${activePhoto.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#090908]/96 backdrop-blur-md"
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta > 55) handlePrev();
            if (delta < -55) handleNext();
            touchStartX.current = null;
          }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#C69C6D]">
                {String((currentIndex ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span className="hidden text-xs tracking-[0.16em] text-[#9A9389] uppercase sm:inline">
                · {activePhoto.category}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {bookingService && (
                <Link
                  to={`/book?service=${encodeURIComponent(bookingService)}`}
                  onClick={onClose}
                  className="hidden items-center gap-2 border border-white/15 px-3.5 py-1.5 text-[11px] tracking-[0.16em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D] sm:inline-flex"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#C69C6D]" />
                  <span>Book {bookingService}</span>
                </Link>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-[#F4F1EA] transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex flex-1 items-center justify-center px-4 sm:px-16">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous photograph"
                className="absolute left-3 z-10 hidden h-11 w-11 items-center justify-center border border-white/15 bg-[#0D0D0C]/80 text-[#F4F1EA] transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D] sm:left-6 sm:flex"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[75vh] max-w-[92vw] items-center justify-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[75vh] max-w-full object-contain shadow-2xl select-none"
              />
            </motion.div>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next photograph"
                className="absolute right-3 z-10 hidden h-11 w-11 items-center justify-center border border-white/15 bg-[#0D0D0C]/80 text-[#F4F1EA] transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D] sm:right-6 sm:flex"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div
            className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif text-xl text-[#F4F1EA] sm:text-2xl">
                {activePhoto.title}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#9A9389] sm:text-sm">
                {activePhoto.caption}
              </p>
            </div>

            {photos.length > 1 && (
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase hidden md:inline">
                  Use ← → keys or Esc
                </span>
                <div className="flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1.5 border border-white/15 px-3 py-2 text-xs text-[#F4F1EA]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 border border-white/15 px-3 py-2 text-xs text-[#F4F1EA]"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
