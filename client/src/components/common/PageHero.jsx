import { useRef } from 'react';
import { useHeroEntrance } from '../../hooks/useHeroEntrance.js';

/**
 * Reusable editorial hero for secondary pages (/craft, /services, /gallery, /enquire).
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
          ? 'flex min-h-[64svh] flex-col justify-end bg-charcoal text-ivory'
          : 'border-b border-beige bg-ivory pt-28 pb-14 text-charcoal sm:pt-36 sm:pb-20'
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
            className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/66 to-charcoal/44"
          />
        </div>
      )}

      <div
        className={`editorial-container relative z-10 ${
          isDark ? 'pt-32 pb-14 sm:pt-40 sm:pb-20' : ''
        }`}
      >
        <div className="max-w-[50rem]">
          <div className="mb-5 flex items-center gap-4">
            <span
              data-hero-rule
              aria-hidden="true"
              className={`h-px w-10 shrink-0 ${isDark ? 'bg-gold' : 'bg-burgundy'}`}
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
            className={`type-page ${isDark ? 'text-ivory' : 'text-charcoal'}`}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              data-hero-item
              className={`type-body-lg mt-[var(--gap-heading-body)] max-w-[56ch] ${
                isDark ? 'text-ivory/84' : 'text-charcoal/78'
              }`}
            >
              {subtitle}
            </p>
          )}

          {note && (
            <p
              data-hero-item
              className={`type-caption mt-6 max-w-[60ch] border-l pl-4 ${
                isDark
                  ? 'border-gold/70 text-ivory/74'
                  : 'border-gold text-charcoal/70'
              }`}
            >
              {note}
            </p>
          )}

          {children && (
            <div data-hero-item className="mt-[var(--gap-body-cta)]">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
