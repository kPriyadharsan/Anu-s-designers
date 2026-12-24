import { useLayoutEffect } from 'react';
import { gsap } from '../lib/gsap.js';

/**
 * Subtle scroll-linked scale settle on editorial feature imagery.
 * Applied only on tablet/desktop widths when prefers-reduced-motion is unset.
 */
export const useScrollScale = (targetRef, { fromScale = 1.09, toScale = 1 } = {}) => {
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
          { scale: fromScale },
          {
            scale: toScale,
            ease: 'none',
            scrollTrigger: {
              trigger: target.parentElement || target,
              start: 'top bottom',
              end: 'bottom 25%',
              scrub: 0.7,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, [targetRef, fromScale, toScale]);
};
