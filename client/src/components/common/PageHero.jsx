import { useRef } from 'react';
import { useHeroEntrance } from '../../hooks/useHeroEntrance.js';

/**
 * Reusable editorial hero for secondary pages (/craft, /services, /gallery, /enquire).
 * Supports both full-bleed dark media backdrops and calm warm-ivory typographic planes.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  media,
  tone = 'light',
  note,
  children,
}) {
  const heroRef = useRef(null);
  useHeroEntrance(heroRef);

  const isDark = tone === 'dark';

  return (
    <section
      ref={heroRef}
      className={`relative overflow-hidden ${
        isDark
          ? 'flex min-h-[68svh] flex-col justify-end bg-charcoal text-ivory'
          : 'border-b border-beige bg-ivory pt-32 pb-16 text-charcoal sm:pt-40 sm:pb-24'
      }`}
    >
      {isDark && media?.src && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            data-hero-media
            src={media.src}
            alt={media.alt}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/62 to-charcoal/42"
          />
        </div>
      )}

      <div
        className={`editorial-container relative z-10 ${
          isDark ? 'pt-36 pb-16 sm:pb-24' : ''
        }`}
      >
        <div className="max-w-[52rem]">
          <div className="mb-6 flex items-center gap-4">
            <span
              data-hero-rule
              aria-hidden="true"
              className={`h-px w-10 ${isDark ? 'bg-gold' : 'bg-burgundy'}`}
            />
            <p
              data-hero-item
              className={`editorial-eyebrow ${isDark ? 'text-gold' : 'text-burgundy'}`}
            >
              {eyebrow}
            </p>
          </div>

          <h1
            data-hero-item
            className={`font-display text-[clamp(2.8rem,6.8vw,5.8rem)] font-light leading-[1.01] tracking-[-0.025em] ${
              isDark ? 'text-ivory' : 'text-charcoal'
            }`}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              data-hero-item
              className={`mt-6 max-w-[52ch] text-[1.04rem] leading-[1.75] sm:text-[1.12rem] ${
                isDark ? 'text-ivory/80' : 'text-charcoal/74'
              }`}
            >
              {subtitle}
            </p>
          )}

          {note && (
            <p
              data-hero-item
              className={`mt-6 max-w-[56ch] border-l pl-4 text-[0.84rem] leading-[1.6] ${
                isDark
                  ? 'border-gold/65 text-ivory/68'
                  : 'border-gold text-charcoal/60'
              }`}
            >
              {note}
            </p>
          )}

          {children && (
            <div data-hero-item className="mt-9">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
