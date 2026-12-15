import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { STUDIO_CONFIG } from '../config/studio';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return sessionStorage.getItem('ify_intro_seen') !== '1';
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('ify_intro_seen', '1');
      setVisible(false);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0D0C] text-[#F4F1EA]"
          aria-hidden="true"
        >
          <div className="relative overflow-hidden px-4 text-center">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl tracking-[0.28em] sm:text-5xl"
            >
              {STUDIO_CONFIG.brandName}
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-4 h-px w-40 origin-left bg-[#C69C6D]/70"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="mt-3 font-mono text-[10px] tracking-[0.35em] text-[#9A9389] uppercase"
            >
              {STUDIO_CONFIG.photographer}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
