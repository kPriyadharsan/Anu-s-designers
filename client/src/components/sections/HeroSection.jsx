import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useHeroEntrance } from '../../hooks/useHeroEntrance.js';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { HERO_CONTENT } from '../../data/siteContent.js';

export function HeroSection() {
  const sectionRef = useRef(null);
  useHeroEntrance(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-label="Anu's Designers introduction"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-charcoal text-ivory"
    >
      {/* Full-bleed editorial photography backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          data-hero-media
          src={HERO_CONTENT.media.src}
          alt={HERO_CONTENT.media.alt}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-[76%_center] md:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-charcoal/58 md:bg-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/66 to-charcoal/16"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/82 via-transparent to-charcoal/44"
        />
      </div>

      <div className="h-[var(--nav-height)] shrink-0" aria-hidden="true" />

      {/* Modern Luxury Hero Stack: bold Space Grotesk + selective italic Cormorant */}
      <div className="editorial-container relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[46rem]">
          <div className="mb-6 flex items-center gap-4">
            <span
              data-hero-rule
              aria-hidden="true"
              className="h-px w-10 shrink-0 bg-gold"
            />
            <p data-hero-item className="editorial-eyebrow text-gold">
              {HERO_CONTENT.eyebrow}
            </p>
          </div>

          <h1 data-hero-item className="type-hero text-ivory">
            <span className="block">{HERO_CONTENT.titleLineOne}</span>{' '}
            <span className="type-editorial-accent mt-1 block text-[1.12em] leading-[0.94] text-ivory/95">
              {HERO_CONTENT.titleLineTwo}
            </span>
          </h1>

          <p
            data-hero-item
            className="mt-7 font-display text-[0.8125rem] font-semibold tracking-[0.14em] uppercase text-beige"
          >
            {HERO_CONTENT.subtitle}
          </p>

          <p
            data-hero-item
            className="type-body-lg mt-4 max-w-[44ch] text-ivory/84"
          >
            {HERO_CONTENT.supportingLine}
          </p>

          <div
            data-hero-item
            className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-9"
          >
            <HairlineLink to={HERO_CONTENT.primaryCta.to} tone="light">
              {HERO_CONTENT.primaryCta.label}
            </HairlineLink>

            <HairlineLink
              to={HERO_CONTENT.secondaryCta.to}
              tone="light"
              className="text-gold hover:text-ivory"
            >
              {HERO_CONTENT.secondaryCta.label}
            </HairlineLink>
          </div>
        </div>
      </div>

      {/* Bottom cue & understated concept label */}
      <div className="editorial-container relative z-10 flex items-end justify-between gap-6 pb-8 sm:pb-10">
        <a
          data-hero-item
          href="#introduction"
          className="group inline-flex min-h-[40px] items-center gap-2.5 font-display text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-ivory/82 transition-colors hover:text-gold"
        >
          <span>Scroll</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </a>

        <p
          data-hero-item
          className="type-caption text-right text-ivory/74"
        >
          Illustrative Concept Visual
        </p>
      </div>
    </section>
  );
}
