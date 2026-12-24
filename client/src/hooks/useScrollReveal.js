import { useLayoutEffect } from 'react';
import { gsap } from '../lib/gsap.js';

/**
 * Scroll-triggered editorial reveal using GSAP ScrollTrigger.
 * Elements inside containerRef marked with [data-reveal] fade/lift into view
 * once; [data-reveal-image] softly uncovers editorial photography.
 * Respects prefers-reduced-motion and cleans up cleanly on unmount.
 */
export const useScrollReveal = (containerRef, options = {}) => {
  const { start = 'top 84%', stagger = 0.09, y = 26 } = options;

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
        const textItems = gsap.utils.toArray('[data-reveal]', scope);
        const mediaItems = gsap.utils.toArray('[data-reveal-image]', scope);

        if (reduced) {
          gsap.set([...textItems, ...mediaItems], {
            clearProps: 'transform,opacity,clipPath',
          });
          return;
        }

        if (textItems.length > 0) {
          gsap.fromTo(
            textItems,
            { y, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: scope,
                start,
                once: true,
              },
            }
          );
        }

        mediaItems.forEach((item) => {
          gsap.fromTo(
            item,
            { clipPath: 'inset(6% 0% 0% 0%)', opacity: 0.85 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'clipPath',
              scrollTrigger: {
                trigger: item,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      },
      scope
    );

    return () => mm.revert();
  }, [containerRef, start, stagger, y]);
};
