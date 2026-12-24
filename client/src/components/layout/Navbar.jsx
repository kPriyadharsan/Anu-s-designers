import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark.jsx';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation.js';
import {
  drawerBackdropVariants,
  drawerPanelVariants,
  filterUnderlineTransition,
} from '../../lib/motion.js';

const DARK_HERO_ROUTES = new Set(['/', '/craft']);

export function Navbar() {
  const location = useLocation();
  const hasDarkHero = DARK_HERO_ROUTES.has(location.pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const useLightText = hasDarkHero && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-height)] transition-colors duration-300 ease-out ${
          useLightText
            ? 'bg-transparent border-b border-ivory/12'
            : 'bg-ivory border-b border-beige'
        }`}
      >
        <div className="editorial-container flex h-full items-center justify-between gap-6">
          <Link to="/" className="shrink-0" aria-label="Anu's Designers — Home">
            <BrandMark tone={useLightText ? 'light' : 'dark'} />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex lg:gap-10"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 font-display text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 ${
                    useLightText
                      ? isActive
                        ? 'text-gold'
                        : 'text-ivory/88 hover:text-gold'
                      : isActive
                        ? 'text-burgundy'
                        : 'text-charcoal/80 hover:text-burgundy'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={filterUnderlineTransition}
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-px ${
                        useLightText ? 'bg-gold' : 'bg-burgundy'
                      }`}
                    />
                  )}
                </Link>
              );
            })}

            <Link
              to="/enquire"
              aria-current={location.pathname === '/enquire' ? 'page' : undefined}
              className={`inline-flex min-h-[42px] items-center border px-5 py-2 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase transition-colors duration-250 ${
                location.pathname === '/enquire'
                  ? 'border-burgundy bg-burgundy text-ivory'
                  : useLightText
                    ? 'border-gold/75 text-ivory hover:bg-gold hover:text-charcoal'
                    : 'border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory'
              }`}
            >
              Enquire
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 items-center justify-center border transition-colors md:hidden ${
              useLightText
                ? 'border-ivory/25 text-ivory hover:border-gold'
                : 'border-charcoal/20 text-charcoal hover:border-charcoal'
            }`}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Whisper-thin scroll progress indicator */}
        {!useLightText && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
            className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gold"
          />
        )}
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav-overlay"
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-charcoal/45 md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              variants={drawerPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(event) => event.stopPropagation()}
              className="flex min-h-[100dvh] w-full flex-col justify-between bg-charcoal px-6 pt-28 pb-12 text-ivory"
            >
              <ul className="flex flex-col border-t border-ivory/15">
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const isActive = location.pathname === item.to;

                  return (
                    <li key={item.to} className="border-b border-ivory/15">
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-baseline justify-between py-5 transition-colors hover:text-gold ${
                          isActive ? 'text-gold' : 'text-ivory'
                        }`}
                      >
                        <span className="font-display text-[2rem] font-semibold tracking-[-0.02em]">
                          {item.label}
                        </span>
                        <span className="font-display text-[0.75rem] font-semibold tracking-[0.1em] text-gold">
                          0{idx + 1}
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li className="border-b border-ivory/15">
                  <Link
                    to="/enquire"
                    onClick={() => setMenuOpen(false)}
                    aria-current={location.pathname === '/enquire' ? 'page' : undefined}
                    className="flex items-baseline justify-between py-5 text-gold transition-colors hover:text-ivory"
                  >
                    <span className="font-display text-[2rem] font-semibold tracking-[-0.02em]">
                      Enquire
                    </span>
                    <span className="font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase">
                      05
                    </span>
                  </Link>
                </li>
              </ul>

              <div className="mt-10 border-t border-ivory/15 pt-6 text-[0.875rem] text-ivory/74">
                <p className="font-display text-lg font-semibold tracking-[-0.015em] text-ivory">
                  Anu&apos;s Designers
                </p>
                <p className="mt-1">Ladies Tailoring &amp; Hand Embroidery Works</p>
                <p className="mt-0.5">Salem, Tamil Nadu, India</p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
