import { useLayoutEffect } from 'react';
import { gsap } from '../lib/gsap.js';

/**
 * Subtle vertical parallax scrub applied only on desktop widths when
 * prefers-reduced-motion is not enabled. Avoids mobile scroll jitter
 * and never hijacks native scrolling.
 */
export const useParallax = (targetRef, distance = 28) => {
  useLayoutEffect(() => {
    const target = targetRef.current;
    if (!target) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        gsap.fromTo(
          target,
          { yPercent: -distance / 8 },
          {
            yPercent: distance / 8,
            ease: 'none',
            scrollTrigger: {
              trigger: target.parentElement || target,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [targetRef, distance]);
};
