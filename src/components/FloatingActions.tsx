import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppQuickUrl } from '../config/studio';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2.5 sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#161614]/90 text-[#F4F1EA] backdrop-blur-md transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildWhatsAppQuickUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Sanchay Verma"
        className="group flex items-center gap-2.5 border border-[#C69C6D]/45 bg-[#0D0D0C]/92 px-3.5 py-2.5 text-[#F4F1EA] shadow-2xl backdrop-blur-md transition-all hover:border-[#C69C6D] hover:bg-[#161614]"
      >
        <MessageCircle className="h-4 w-4 text-[#C69C6D] transition-transform group-hover:scale-110" />
        <span className="hidden font-mono text-[11px] tracking-[0.16em] uppercase sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
