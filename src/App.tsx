import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { ExhibitionCursor } from './components/ExhibitionCursor';
import { FloatingActions } from './components/FloatingActions';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { BookPage } from './pages/BookPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0D0D0C] px-5 pt-28 text-center text-[#F4F1EA]">
      <p className="font-mono text-xs tracking-[0.24em] text-[#C69C6D] uppercase">404 · Frame Missing</p>
      <h1 className="mt-4 font-serif text-5xl">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-[#9A9389]">
        The page you requested could not be found. Return to the studio homepage or explore our
        photography galleries.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="border border-[#F4F1EA] bg-[#F4F1EA] px-6 py-3 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase hover:border-[#C69C6D] hover:bg-[#C69C6D]"
        >
          Back to Home
        </Link>
        <Link
          to="/book"
          className="border border-white/20 px-6 py-3 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase hover:border-[#C69C6D]"
        >
          Book a Shoot
        </Link>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.32, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio/wedding" element={<CategoryPage forcedSlug="wedding" />} />
          <Route path="/portfolio/portrait" element={<CategoryPage forcedSlug="portrait" />} />
          <Route path="/portfolio/nature" element={<CategoryPage forcedSlug="nature" />} />
          <Route path="/portfolio/product" element={<CategoryPage forcedSlug="product" />} />
          <Route path="/portfolio/street" element={<CategoryPage forcedSlug="street" />} />
          <Route path="/portfolio/political" element={<CategoryPage forcedSlug="political" />} />
          <Route path="/portfolio/:category" element={<CategoryPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Preloader />
        <ExhibitionCursor />
        <div className="film-grain" aria-hidden="true" />
        <div className="flex min-h-screen flex-col bg-[#0D0D0C] text-[#F4F1EA]">
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
        <FloatingActions />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
