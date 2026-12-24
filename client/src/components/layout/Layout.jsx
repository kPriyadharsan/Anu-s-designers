import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';
import { ScrollTrigger } from '../../lib/gsap.js';
import { EASE_EDITORIAL } from '../../lib/motion.js';

export function Layout({ children }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => window.clearTimeout(refreshTimer);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <motion.main
        id="main-content"
        key={pathname}
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
