import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '../common/BrandMark.jsx';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation.js';
import { useNavbarScroll } from '../../hooks/useNavbarScroll.js';
import {
  drawerBackdropVariants,
  drawerItemVariants,
  drawerPanelVariants,
  filterUnderlineTransition,
  EASE_EDITORIAL,
} from '../../lib/motion.js';

const DARK_HERO_ROUTES = new Set(['/', '/craft']);

export function Navbar() {
  const location = useLocation();
  const hasDarkHero = DARK_HERO_ROUTES.has(location.pathname);
  const { isScrolled, isCompact } = useNavbarScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        toggleButtonRef.current?.focus();
      }
      return undefined;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const firstLink = drawerRef.current?.querySelector('a, button');
      firstLink?.focus();
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) {
        return;
      }

      const focusable = [
        toggleButtonRef.current,
        ...drawerRef.current.querySelectorAll('a[href], button:not([disabled])'),
      ].filter(Boolean);

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const useLightText = hasDarkHero && !isScrolled && !menuOpen;
  const compactActive = isCompact && !menuOpen;
  const showProgress = isScrolled && !menuOpen;

  return (
    <>
      <header
        data-scrolled={isScrolled ? 'true' : 'false'}
        data-compact={compactActive ? 'true' : 'false'}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-[360ms] ease-[var(--ease-editorial)] ${
          useLightText
            ? 'focus-light border-b border-ivory/14 bg-transparent shadow-none'
            : 'border-b border-border bg-ivory shadow-[0_1px_0_rgba(36,35,31,0.04),0_10px_28px_-22px_rgba(16,58,50,0.22)]'
        }`}
      >
        <div
          className={`editorial-container flex items-center justify-between gap-4 transition-[height] duration-[320ms] ease-[var(--ease-editorial)] ${
            compactActive ? 'h-[64px]' : 'h-[var(--nav-height)]'
          }`}
        >
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-offset-4"
            aria-label="Anu's Designers — Home"
          >
            <BrandMark
              tone={useLightText ? 'light' : 'dark'}
              condensed={compactActive}
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center md:flex md:gap-5 lg:gap-9"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap py-2 font-display text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors duration-250 ${
                    useLightText
                      ? isActive
                        ? 'text-gold-on-dark'
                        : 'text-ivory/90 hover:text-gold-on-dark'
                      : isActive
                        ? 'text-peacock'
                        : 'text-ink-secondary hover:text-peacock'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={filterUnderlineTransition}
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] ${
                        useLightText ? 'bg-gold-on-dark' : 'bg-peacock'
                      }`}
                    />
                  )}
                </Link>
              );
            })}

            <Link
              to="/enquire"
              aria-current={location.pathname === '/enquire' ? 'page' : undefined}
              className={`inline-flex min-h-[42px] shrink-0 items-center whitespace-nowrap border px-4 py-2 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase transition-colors duration-250 lg:px-5 ${
                location.pathname === '/enquire'
                  ? 'border-peacock bg-peacock text-white'
                  : useLightText
                    ? 'border-gold-on-dark/80 text-ivory hover:border-peacock hover:bg-peacock hover:text-white'
                    : 'border-peacock text-peacock hover:border-peacock-deep hover:bg-peacock-deep hover:text-white'
              }`}
            >
              Enquire
            </Link>
          </nav>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors duration-250 md:hidden ${
              useLightText
                ? 'border-ivory/35 text-ivory hover:border-gold-on-dark hover:text-gold-on-dark'
                : 'border-peacock/45 text-peacock hover:border-peacock hover:bg-peacock hover:text-white'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="icon-close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.9 }}
                  transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                  className="inline-flex"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="icon-menu"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                  className="inline-flex"
                >
                  <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Antique-gold scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
          className={`pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gold transition-opacity duration-300 ${
            showProgress ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav-overlay"
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-ink/50 md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              ref={drawerRef}
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              variants={drawerPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(event) => event.stopPropagation()}
              style={{
                paddingTop: 'calc(var(--nav-height) + env(safe-area-inset-top, 0px) + 1.5rem)',
                paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom, 0px))',
              }}
              className="focus-light flex min-h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-peacock-deep px-6 text-ivory"
            >
              <motion.ul className="flex flex-col border-t border-border/22">
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const isActive = location.pathname === item.to;

                  return (
                    <motion.li
                      key={item.to}
                      variants={drawerItemVariants}
                      className="border-b border-border/22"
                    >
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex min-h-[64px] items-center justify-between py-4 transition-colors hover:text-gold-on-dark ${
                          isActive ? 'text-gold-on-dark' : 'text-ivory'
                        }`}
                      >
                        <span className="flex items-center gap-3.5">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rotate-45 transition-opacity ${
                              isActive ? 'bg-gold-on-dark opacity-100' : 'bg-gold-on-dark opacity-0'
                            }`}
                          />
                          <span className="font-display text-[1.9rem] font-semibold leading-none tracking-[-0.02em]">
                            {item.label}
                          </span>
                        </span>
                        <span className="font-display text-[0.75rem] font-semibold tracking-[0.1em] text-gold-on-dark">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}

                <motion.li
                  variants={drawerItemVariants}
                  className="border-b border-border/22"
                >
                  <Link
                    to="/enquire"
                    onClick={() => setMenuOpen(false)}
                    aria-current={location.pathname === '/enquire' ? 'page' : undefined}
                    className={`flex min-h-[64px] items-center justify-between py-4 transition-colors hover:text-gold-on-dark ${
                      location.pathname === '/enquire' ? 'text-gold-on-dark' : 'text-ivory'
                    }`}
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rotate-45 transition-opacity ${
                          location.pathname === '/enquire'
                            ? 'bg-gold-on-dark opacity-100'
                            : 'bg-gold-on-dark opacity-0'
                        }`}
                      />
                      <span className="font-display text-[1.9rem] font-semibold leading-none tracking-[-0.02em]">
                        Enquire
                      </span>
                    </span>
                    <span className="font-display text-[0.75rem] font-semibold tracking-[0.1em] text-gold-on-dark">
                      05
                    </span>
                  </Link>
                </motion.li>
              </motion.ul>

              <motion.div
                variants={drawerItemVariants}
                className="mt-10 border-t border-border/22 pt-6 text-[0.875rem] text-sage/88"
              >
                <p className="font-display text-[1.15rem] font-semibold tracking-[-0.015em] text-ivory">
                  Anu&apos;s Designers
                </p>
                <p className="mt-1">Ladies Tailoring &amp; Hand Embroidery Works</p>
                <p className="mt-0.5 text-sage/78">Salem, Tamil Nadu, India</p>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
