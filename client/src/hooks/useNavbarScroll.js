import { useEffect, useRef, useState } from 'react';

const SCROLL_ENTER_Y = 56;
const SCROLL_EXIT_Y = 24;
const COMPACT_START_Y = 160;
const DIRECTION_DELTA = 10;

/**
 * Scroll-state tracker for the fixed Navbar.
 * - Uses passive listener + requestAnimationFrame throttling.
 * - Uses hysteresis (56px enter / 24px exit) to prevent flicker at the hero boundary.
 * - Detects scroll direction to gently compact the navbar on scroll-down without hiding it.
 * - Only triggers a React state update when { isScrolled, isCompact } actually changes.
 */
export const useNavbarScroll = () => {
  const [navState, setNavState] = useState({
    isScrolled: false,
    isCompact: false,
  });

  const lastYRef = useRef(0);
  const stateRef = useRef(navState);
  const rafRef = useRef(null);

  useEffect(() => {
    const update = () => {
      rafRef.current = null;
      const y = Math.max(window.scrollY || 0, 0);
      const prevY = lastYRef.current;
      const delta = y - prevY;
      const prev = stateRef.current;

      const isScrolled = prev.isScrolled
        ? y > SCROLL_EXIT_Y
        : y > SCROLL_ENTER_Y;

      let isCompact = prev.isCompact;
      if (y <= COMPACT_START_Y) {
        isCompact = false;
      } else if (delta > DIRECTION_DELTA) {
        isCompact = true;
      } else if (delta < -DIRECTION_DELTA) {
        isCompact = false;
      }

      if (Math.abs(delta) >= DIRECTION_DELTA || y <= COMPACT_START_Y) {
        lastYRef.current = y;
      }

      if (isScrolled !== prev.isScrolled || isCompact !== prev.isCompact) {
        const next = { isScrolled, isCompact };
        stateRef.current = next;
        setNavState(next);
      }
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    };

    lastYRef.current = Math.max(window.scrollY || 0, 0);
    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return navState;
};
