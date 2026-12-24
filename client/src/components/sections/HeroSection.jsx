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
        {/* Extra veil on compact mobile viewports so light serif & CTAs keep strong contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-charcoal/58 md:bg-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/64 to-charcoal/16"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/78 via-transparent to-charcoal/44"
        />
      </div>

      <div className="h-[var(--nav-height)] shrink-0" aria-hidden="true" />

      {/* Editorial headline stack */}
      <div className="editorial-container relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[44rem]">
          <div className="mb-7 flex items-center gap-4">
            <span
              data-hero-rule
              aria-hidden="true"
              className="h-px w-10 bg-gold"
            />
            <p data-hero-item className="editorial-eyebrow text-gold">
              {HERO_CONTENT.eyebrow}
            </p>
          </div>

          <h1
            data-hero-item
            className="font-display text-[clamp(3.75rem,10vw,8.6rem)] font-light leading-[0.94] tracking-[-0.025em] text-ivory"
          >
            <span className="block">{HERO_CONTENT.titleLineOne}</span>{' '}
            <span className="block font-light italic text-ivory/95">
              {HERO_CONTENT.titleLineTwo}
            </span>
          </h1>

          <p
            data-hero-item
            className="mt-7 font-sans text-[0.74rem] font-medium tracking-[0.24em] uppercase text-beige sm:text-[0.8rem]"
          >
            {HERO_CONTENT.subtitle}
          </p>

          <p
            data-hero-item
            className="mt-5 max-w-[42ch] text-[1rem] leading-[1.72] text-ivory/82 sm:text-[1.1rem]"
          >
            {HERO_CONTENT.supportingLine}
          </p>

          <div
            data-hero-item
            className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-10"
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
          className="group inline-flex items-center gap-3 font-sans text-[0.68rem] tracking-[0.22em] uppercase text-ivory/72 transition-colors hover:text-gold"
        >
          <span>Scroll</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
            strokeWidth={1.3}
            aria-hidden="true"
          />
        </a>

        <p
          data-hero-item
          className="text-right font-sans text-[0.64rem] tracking-[0.18em] uppercase text-ivory/52 sm:text-[0.66rem]"
        >
          Illustrative Concept Visual
        </p>
      </div>
    </section>
  );
}
