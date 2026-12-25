import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { gsap } from '../../lib/gsap.js';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.js';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { HERO_CONTENT } from '../../data/siteContent.js';

const FALLBACK_SAREE_SRC = '/images/saree-cutout.webp';

export function SareeCinematicStory() {
  const prefersReduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const controllerRef = useRef(null);
  const latestProgressRef = useRef(0);
  const inViewRef = useRef(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const carouselPausedRef = useRef(false);

  // Lazy-load Three.js & boot the real 3D silk saree scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    let cancelled = false;
    let instance = null;
    let observer = null;

    const handleResize = () => {
      if (!instance || !canvas.parentElement) return;
      instance.setSize(canvas.parentElement.clientWidth, canvas.parentElement.clientHeight);
    };

    const canHover =
      !prefersReduced && window.matchMedia?.('(pointer: fine)').matches;

    const handlePointerMove = (e) => {
      if (!instance) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      instance.setPointer(nx, ny);
    };

    const syncPausedState = () => {
      if (!instance) return;
      instance.setPaused(!inViewRef.current || document.visibilityState === 'hidden');
    };

    import('../../lib/saree3d/createSareeScene.js')
      .then(({ createSareeScene }) => {
        if (cancelled || !canvasRef.current) return;
        instance = createSareeScene(canvasRef.current, { reducedMotion: prefersReduced });
        if (!instance) {
          setWebglFailed(true);
          return;
        }
        controllerRef.current = instance;
        instance.setProgress(prefersReduced ? 0 : latestProgressRef.current);
        instance.setCarouselPaused(carouselPausedRef.current);
        window.addEventListener('resize', handleResize, { passive: true });
        document.addEventListener('visibilitychange', syncPausedState);
        if (canHover) {
          window.addEventListener('pointermove', handlePointerMove, { passive: true });
        }

        // Pause WebGL render loop when hero story scrolls outside viewport or tab is hidden
        if (!prefersReduced && typeof IntersectionObserver !== 'undefined' && sectionRef.current) {
          observer = new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) {
                inViewRef.current = entry.isIntersecting;
                syncPausedState();
              }
            },
            { rootMargin: '120px 0px', threshold: 0 }
          );
          observer.observe(sectionRef.current);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setWebglFailed(true);
        }
      });

    return () => {
      cancelled = true;
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', syncPausedState);
      if (canHover) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      if (controllerRef.current) {
        controllerRef.current.dispose();
        controllerRef.current = null;
      } else if (instance) {
        instance.dispose();
      }
    };
  }, [prefersReduced]);

  useEffect(() => {
    carouselPausedRef.current = carouselPaused;
    controllerRef.current?.setCarouselPaused(carouselPaused);
  }, [carouselPaused]);

  // GSAP ScrollTrigger drives the continuous 3D spread -> hold -> exact re-merge -> close-up story
  useLayoutEffect(() => {
    if (prefersReduced) {
      return undefined;
    }

    const section = sectionRef.current;
    if (!section) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Crisp mount entrance for Scene 01 typography
      gsap.fromTo(
        '[data-story-hero-in]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.set('[data-caption-2], [data-caption-3], [data-caption-5]', {
        opacity: 0,
        y: 16,
      });
      gsap.set('[data-caption-4]', {
        autoAlpha: 0,
        y: 16,
        pointerEvents: 'none',
      });
      gsap.set('[data-stage-words]', { opacity: 0, scale: 0.96 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            latestProgressRef.current = self.progress;
            controllerRef.current?.setProgress(self.progress);
          },
        },
      });

      // Scene 01 -> 02: Hero copy clears as the 3D saree glides to center
      tl.to(
        '[data-hero-copy]',
        { opacity: 0, y: -36, duration: 0.13, ease: 'power2.in' },
        0.03
      )
        .to('[data-hero-chrome]', { opacity: 0, duration: 0.1 }, 0.03)
        .to('[data-caption-2]', { opacity: 1, y: 0, duration: 0.06 }, 0.14)
        .to('[data-caption-2]', { opacity: 0, y: -10, duration: 0.05 }, 0.24)

        // Scene 03: Saree explodes voxel-by-voxel into tumbling 3D silk/gold tiles
        .to('[data-caption-3]', { opacity: 1, y: 0, duration: 0.07 }, 0.30)
        .to('[data-caption-3]', { opacity: 0, y: -10, duration: 0.06 }, 0.49)

        // Scene 04: Tiles re-merge seamlessly into the solid rotating 3D saree + orbiting real panels
        .to('[data-stage-words]', { opacity: 0.10, scale: 1, duration: 0.1 }, 0.55)
        .to('[data-caption-4]', { autoAlpha: 1, y: 0, pointerEvents: 'auto', duration: 0.05 }, 0.56)
        .to('[data-caption-4]', { autoAlpha: 0, y: -10, pointerEvents: 'none', duration: 0.05 }, 0.78)
        .to('[data-stage-words]', { opacity: 0, scale: 1.05, duration: 0.1 }, 0.78)

        // Scene 05: Oversized 3D silk & gold zari pallu close-up climax
        .to('[data-caption-5]', { opacity: 1, y: 0, duration: 0.08 }, 0.85)
        .to({}, { duration: 0.07 });
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  // Simplified static 3D presentation when prefers-reduced-motion is enabled
  if (prefersReduced) {
    return (
      <section
        aria-label="Anu's Designers introduction"
        className="focus-light relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-stage text-ivory"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 70% 48%, rgba(23, 75, 63, 0.42) 0%, rgba(181, 138, 74, 0.12) 42%, rgba(18, 38, 33, 0.96) 78%)',
          }}
        />
        {!webglFailed ? (
          <canvas
            ref={canvasRef}
            aria-label="3D crimson silk saree model with gold zari border (illustrative concept)"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          />
        ) : (
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-full items-center justify-center lg:w-[54%]">
            <img
              src={FALLBACK_SAREE_SRC}
              alt="Crimson silk saree with antique gold zari border (illustrative concept visual)"
              className="w-[82%] max-w-[34rem] object-contain"
            />
          </div>
        )}

        <div className="h-[var(--nav-height)] shrink-0" aria-hidden="true" />
        <div className="editorial-container relative z-20 mb-auto pt-5 sm:pt-7 md:pt-10 lg:pt-14">
          <div className="max-w-[34rem]">
            <div className="mb-5 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-gold-on-dark" />
              <p className="editorial-eyebrow text-gold-on-dark">{HERO_CONTENT.eyebrow}</p>
            </div>
            <h1 className="type-hero text-ivory">
              <span className="block">{HERO_CONTENT.titleLineOne}</span>{' '}
              <span className="type-editorial-accent mt-1 block text-[1.12em] leading-[0.94] text-ivory/95">
                {HERO_CONTENT.titleLineTwo}
              </span>
            </h1>
            <p className="mt-6 font-display text-[0.8125rem] font-semibold tracking-[0.14em] uppercase text-sage">
              {HERO_CONTENT.subtitle}
            </p>
            <p className="type-body-lg mt-4 max-w-[42ch] text-ivory/88">
              {HERO_CONTENT.supportingLine}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <HairlineLink to={HERO_CONTENT.primaryCta.to} tone="light">
                {HERO_CONTENT.primaryCta.label}
              </HairlineLink>
              <HairlineLink
                to={HERO_CONTENT.secondaryCta.to}
                tone="light"
                className="text-gold-on-dark hover:text-ivory"
              >
                {HERO_CONTENT.secondaryCta.label}
              </HairlineLink>
            </div>
          </div>
        </div>
        <div className="editorial-container relative z-20 flex items-center justify-between pb-8">
          <a
            href="#introduction"
            className="inline-flex min-h-[40px] items-center gap-2 font-display text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-ivory/84 hover:text-gold-on-dark"
          >
            <span>Scroll Down</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <p className="type-caption text-sage/82">Illustrative 3D saree concept</p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Anu's Designers 3D saree story"
      className="focus-light relative h-[420vh] w-full bg-stage text-ivory md:h-[490vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-stage">
        {/* Deep peacock-heritage studio backdrop glow (never tints the 3D saree or real photos) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 58% 46%, rgba(23, 75, 63, 0.44) 0%, rgba(181, 138, 74, 0.13) 40%, rgba(16, 58, 50, 0.45) 62%, rgba(18, 38, 33, 0.98) 84%)',
          }}
        />

        {/* Monumental subtle editorial display typography behind the rotating 3D saree (Scene 04) */}
        <div
          data-stage-words
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center will-change-transform"
        >
          <p className="font-display text-[clamp(3.6rem,15vw,13rem)] font-bold leading-[0.86] tracking-[-0.04em] uppercase text-ivory select-none">
            Woven
          </p>
          <p className="font-display text-[clamp(3.2rem,13vw,11.5rem)] font-bold leading-[0.88] tracking-[-0.04em] uppercase text-gold-on-dark select-none">
            With Care
          </p>
        </div>

        {/* Full-bleed WebGL Three.js 3D Silk Saree Canvas */}
        {!webglFailed ? (
          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D crimson silk saree with antique gold zari border"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          />
        ) : (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <img
              src={FALLBACK_SAREE_SRC}
              alt="Crimson silk saree with antique gold zari border (illustrative concept visual)"
              className="w-[82vw] max-w-[36rem] object-contain"
            />
          </div>
        )}

        {/* Scene 01 — Opening Editorial Hero Copy (positioned in UPPER viewport) */}
        <div className="h-[var(--nav-height)] shrink-0" aria-hidden="true" />
        <div
          data-hero-copy
          className="editorial-container pointer-events-auto relative z-30 mb-auto pt-4 sm:pt-6 md:pt-9 lg:pt-12"
        >
          <div className="max-w-[30rem] md:max-w-[29rem] lg:max-w-[34rem]">
            <div className="mb-2.5 flex items-center gap-3 md:mb-5">
              <span
                data-story-hero-in
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-gold-on-dark"
              />
              <p data-story-hero-in className="editorial-eyebrow text-gold-on-dark">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1 data-story-hero-in className="type-hero text-ivory drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
              <span className="block">{HERO_CONTENT.titleLineOne}</span>{' '}
              <span className="type-editorial-accent mt-0.5 block text-[1.12em] leading-[0.94] text-ivory/95">
                {HERO_CONTENT.titleLineTwo}
              </span>
            </h1>

            <p
              data-story-hero-in
              className="mt-2.5 font-display text-[0.75rem] font-semibold tracking-[0.14em] uppercase text-sage sm:text-[0.8125rem] md:mt-5"
            >
              {HERO_CONTENT.subtitle}
            </p>

            <p
              data-story-hero-in
              className="type-body mt-2 max-w-[36ch] text-[0.9375rem] text-ivory/90 sm:text-[1rem] md:mt-3 md:text-[1.0625rem]"
            >
              {HERO_CONTENT.supportingLine}
            </p>

            <div
              data-story-hero-in
              className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-2.5 md:mt-7"
            >
              <HairlineLink to={HERO_CONTENT.primaryCta.to} tone="light">
                {HERO_CONTENT.primaryCta.label}
              </HairlineLink>
              <HairlineLink
                to={HERO_CONTENT.secondaryCta.to}
                tone="light"
                className="text-gold-on-dark hover:text-ivory"
              >
                {HERO_CONTENT.secondaryCta.label}
              </HairlineLink>
            </div>
          </div>
        </div>

        {/* Scene 01 bottom chrome */}
        <div
          data-hero-chrome
          style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 0px))' }}
          className="editorial-container relative z-30 flex items-center justify-between gap-4 md:pb-8"
        >
          <a
            href="#introduction"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap font-display text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-ivory/86 transition-colors hover:text-gold-on-dark"
          >
            <span className="sm:hidden">Scroll</span>
            <span className="hidden sm:inline">Scroll to Explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </a>
          <p className="type-caption shrink-0 whitespace-nowrap text-right text-sage/82">
            <span className="sm:hidden">3D saree concept</span>
            <span className="hidden sm:inline">Illustrative 3D saree concept</span>
          </p>
        </div>

        {/* Scenes 02–05 storytelling captions */}
        <div
          style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom, 0px))' }}
          className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-6 text-center md:bottom-9"
        >
          <p
            data-caption-2
            className="editorial-eyebrow absolute bottom-0 text-ivory/92 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          >
            Scroll to unfold the saree
          </p>
          <p
            data-caption-3
            className="type-editorial-accent absolute bottom-0 whitespace-nowrap text-[clamp(1.65rem,3.8vw,2.75rem)] leading-[1.15] text-ivory drop-shadow-[0_2px_14px_rgba(0,0,0,0.72)]"
          >
            Every thread holds a detail.
          </p>
          <div
            data-caption-4
            className="invisible absolute bottom-0 flex max-w-[calc(100vw-2rem)] items-center gap-3 border border-gold/40 bg-peacock-deep/92 py-1.5 pl-4 pr-1.5 text-ivory"
          >
            <p className="editorial-eyebrow whitespace-nowrap">
              <span className="hidden sm:inline">3D Saree Concept &amp; </span>
              <span>Real Studio Work</span>
            </p>
            <button
              type="button"
              onClick={() => setCarouselPaused((prev) => !prev)}
              aria-pressed={carouselPaused}
              aria-label={
                carouselPaused
                  ? 'Resume spinning carousel rotation'
                  : 'Pause spinning carousel rotation'
              }
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-gold-on-dark/55 text-gold-on-dark transition-colors hover:border-ivory hover:bg-peacock hover:text-ivory"
            >
              {carouselPaused ? (
                <Play className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
          </div>
          <div
            data-caption-5
            className="absolute bottom-0 flex flex-col items-center gap-2 border border-gold/35 bg-peacock-deep/86 px-6 py-4"
          >
            <p className="type-subheading text-ivory">
              Rich silk. Fine gold detail.
            </p>
            <p className="type-caption text-sage">
              Keep scrolling to see our real tailoring and embroidery work ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
