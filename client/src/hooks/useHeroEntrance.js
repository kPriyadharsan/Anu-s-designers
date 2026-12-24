import { useLayoutEffect } from 'react';
import { gsap } from '../lib/gsap.js';

/**
 * Orchestrates the editorial hero entrance inside a scoped gsap.context().
 * Uses gsap.matchMedia() so prefers-reduced-motion users immediately see
 * the final settled state with zero motion.
 */
export const useHeroEntrance = (containerRef) => {
  useLayoutEffect(() => {
    const scope = containerRef.current;
    if (!scope) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: '(prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduced } = context.conditions;

        if (reduced) {
          gsap.set('[data-hero-item], [data-hero-media], [data-hero-rule]', {
            clearProps: 'transform,opacity,clipPath',
          });
          return;
        }

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
        });

        tl.fromTo(
          '[data-hero-media]',
          { scale: 1.07, opacity: 0.72 },
          { scale: 1, opacity: 1, duration: 1.35, ease: 'power2.out' },
          0
        )
          .fromTo(
            '[data-hero-rule]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.85 },
            0.12
          )
          .fromTo(
            '[data-hero-item]',
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.11,
              clearProps: 'transform',
            },
            0.18
          );
      },
      scope
    );

    return () => mm.revert();
  }, [containerRef]);
};
