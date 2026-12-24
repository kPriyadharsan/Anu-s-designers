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
          ? 'focus-light flex min-h-[64svh] flex-col justify-end bg-peacock-deep text-ivory'
          : 'border-b border-border bg-ivory pt-28 pb-14 text-ink sm:pt-36 sm:pb-20'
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
            className={`h-full w-full object-cover ${media.objectPosition || 'object-center'}`}
          />
          {/* Neutral dark scrim ensures AA text contrast without tinting the fabric colours green */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/50 to-ink/28"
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
              className={`h-px w-10 shrink-0 ${isDark ? 'bg-gold-on-dark' : 'bg-gold'}`}
            />
            <p
              data-hero-item
              className={`editorial-eyebrow ${isDark ? 'text-gold-on-dark' : 'text-peacock'}`}
            >
              {eyebrow}
            </p>
          </div>

          <h1
            data-hero-item
            className={`type-page ${isDark ? 'text-ivory' : 'text-ink'}`}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              data-hero-item
              className={`type-body-lg mt-[var(--gap-heading-body)] max-w-[56ch] ${
                isDark ? 'text-sage/92' : 'text-ink-secondary'
              }`}
            >
              {subtitle}
            </p>
          )}

          {note && (
            <p
              data-hero-item
              className={`type-caption mt-6 max-w-[60ch] border-l-2 pl-4 ${
                isDark
                  ? 'border-gold-on-dark/80 text-ivory/82'
                  : 'border-gold text-ink-secondary'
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
