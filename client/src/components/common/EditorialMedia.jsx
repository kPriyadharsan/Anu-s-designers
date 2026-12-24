import { useRef, useState } from 'react';
import { useParallax } from '../../hooks/useParallax.js';
import { useScrollScale } from '../../hooks/useScrollScale.js';

const PLACEHOLDER_THEMES = {
  burgundy: {
    bg: 'bg-burgundy',
    accent: 'border-gold/40',
    line: 'bg-gold/30',
    ink: 'text-ivory',
    sub: 'text-ivory/68',
    corner: 'border-gold/55',
  },
  charcoal: {
    bg: 'bg-charcoal',
    accent: 'border-gold/35',
    line: 'bg-gold/30',
    ink: 'text-ivory',
    sub: 'text-ivory/68',
    corner: 'border-gold/55',
  },
  beige: {
    bg: 'bg-beige/65',
    accent: 'border-charcoal/18',
    line: 'bg-burgundy/40',
    ink: 'text-charcoal',
    sub: 'text-charcoal/64',
    corner: 'border-charcoal/25',
  },
};

/**
 * Editorial image frame with smooth loading fade, optional GSAP desktop parallax
 * or scroll-linked scale settle, and refined architectural fallback plates.
 */
export function EditorialMedia({
  asset,
  aspectClass = 'aspect-[3/4]',
  parallax = false,
  parallaxDistance = 24,
  scrollScale = false,
  placeholderTone,
  placeholderLabel,
  placeholderSublabel,
  showCaption = true,
  reveal = true,
  imageClassName = '',
  className = '',
  priority = false,
  showPlaceholderBadge = true,
}) {
  const mediaRef = useRef(null);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useParallax(parallax ? mediaRef : { current: null }, parallaxDistance);
  useScrollScale(scrollScale && !parallax ? mediaRef : { current: null });

  const resolvedTone = placeholderTone || asset?.placeholderTone || 'beige';
  const resolvedLabel = placeholderLabel || asset?.placeholderLabel || 'Photography Pending';
  const resolvedSublabel = placeholderSublabel || asset?.placeholderSublabel;

  const shouldRenderFallback = !asset?.src || hasError;
  const theme = PLACEHOLDER_THEMES[resolvedTone] || PLACEHOLDER_THEMES.beige;

  return (
    <figure className={`m-0 ${className}`}>
      <div
        data-reveal-image={reveal ? '' : undefined}
        className={`relative w-full overflow-hidden ${aspectClass} ${
          shouldRenderFallback ? theme.bg : 'bg-beige/40'
        }`}
      >
        {!shouldRenderFallback ? (
          <>
            {!isLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-beige/45 transition-opacity duration-500"
              />
            )}
            <img
              ref={mediaRef}
              src={asset.src}
              alt={asset.alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className={`h-full w-full object-cover transition-all duration-700 ease-out ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              } ${
                parallax
                  ? 'scale-[1.09] will-change-transform'
                  : scrollScale
                    ? 'will-change-transform'
                    : 'group-hover:scale-[1.03]'
              } ${imageClassName}`}
            />
          </>
        ) : (
          <div
            ref={mediaRef}
            role="img"
            aria-label={asset?.alt || resolvedLabel}
            className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l ${theme.corner}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r ${theme.corner}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l ${theme.corner}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r ${theme.corner}`}
            />

            <div className="flex items-center justify-between gap-4">
              <span
                className={`font-sans text-[0.65rem] tracking-[0.22em] uppercase ${theme.sub}`}
              >
                Reserved Frame
              </span>
              <span className={`h-px flex-1 ${theme.line}`} aria-hidden="true" />
              <span
                className={`font-sans text-[0.65rem] tracking-[0.16em] uppercase ${theme.sub}`}
              >
                {asset?.aspect || '3 / 4'}
              </span>
            </div>

            <div className={`my-auto border-y py-7 sm:py-9 ${theme.accent}`}>
              <p
                className={`font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.12] ${theme.ink}`}
              >
                {resolvedLabel}
              </p>
              {resolvedSublabel && (
                <p
                  className={`mt-3 max-w-[34ch] text-[0.86rem] leading-[1.58] ${theme.sub}`}
                >
                  {resolvedSublabel}
                </p>
              )}
            </div>

            <p
              className={`font-sans text-[0.64rem] tracking-[0.16em] uppercase ${theme.sub}`}
            >
              Image Unavailable
            </p>
          </div>
        )}
      </div>

      {showCaption && asset?.caption && (
        <figcaption className="type-caption mt-[var(--gap-media-caption)] flex items-baseline justify-between gap-4 text-charcoal/70">
          <span>{asset.caption}</span>
          {showPlaceholderBadge && asset.isPlaceholder && (
            <span className="shrink-0 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-burgundy">
              Concept
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
