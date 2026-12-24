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
      className="focus-light relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-peacock-deep text-ivory"
    >
      <div className="h-[var(--nav-height)] shrink-0" aria-hidden="true" />

      {/* Split Editorial Hero: bold Space Grotesk + selective italic Cormorant + real garment showcase */}
      <div className="editorial-container relative z-10 py-6 sm:py-12 lg:py-16">
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="mb-6 flex items-center gap-4">
              <span
                data-hero-rule
                aria-hidden="true"
                className="h-px w-10 shrink-0 bg-gold-on-dark"
              />
              <p data-hero-item className="editorial-eyebrow text-gold-on-dark">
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
              className="mt-6 font-display text-[0.8125rem] font-semibold tracking-[0.14em] uppercase text-sage"
            >
              {HERO_CONTENT.subtitle}
            </p>

            <p
              data-hero-item
              className="type-body-lg mt-4 max-w-[42ch] text-ivory/84"
            >
              {HERO_CONTENT.supportingLine}
            </p>

            <div
              data-hero-item
              className="mt-7 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-9"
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

          {/* Framed real Anu's Designers work — compact on mobile so headline & CTAs stay above the fold */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:flex lg:justify-end">
            <figure className="relative m-0 mx-auto w-full max-w-[17rem] sm:max-w-[24rem] lg:mx-0 lg:max-w-[34rem]">
              <div className="relative overflow-hidden border border-gold/30 bg-ivory p-2 sm:p-3 lg:p-3.5">
                <div className="relative aspect-square w-full overflow-hidden bg-sage">
                  <img
                    data-hero-media
                    src={HERO_CONTENT.media.src}
                    alt={HERO_CONTENT.media.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <figcaption
                data-hero-item
                className="type-caption mt-2.5 flex items-center justify-between gap-4 text-ivory/74"
              >
                <span className="truncate">{HERO_CONTENT.media.caption}</span>
                <span className="shrink-0 font-display text-[0.75rem] font-semibold tracking-[0.08em] uppercase text-gold-on-dark">
                  Real Work
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="editorial-container relative z-10 flex items-center justify-between gap-6 pb-8">
        <a
          data-hero-item
          href="#introduction"
          className="group inline-flex min-h-[40px] items-center gap-2.5 font-display text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-ivory/82 transition-colors hover:text-gold-on-dark"
        >
          <span>Scroll Down</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </a>

        <p
          data-hero-item
          className="type-caption hidden text-ivory/72 sm:block"
        >
          11 real photos supplied for this website
        </p>
      </div>
    </section>
  );
}
