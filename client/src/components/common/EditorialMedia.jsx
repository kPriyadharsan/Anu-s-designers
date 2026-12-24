import { useRef, useState } from 'react';
import { useParallax } from '../../hooks/useParallax.js';

const PLACEHOLDER_THEMES = {
  burgundy: {
    bg: 'bg-burgundy',
    accent: 'border-gold/40',
    line: 'bg-gold/30',
    ink: 'text-ivory',
    sub: 'text-ivory/68',
  },
  charcoal: {
    bg: 'bg-charcoal',
    accent: 'border-gold/35',
    line: 'bg-gold/30',
    ink: 'text-ivory',
    sub: 'text-ivory/68',
  },
  beige: {
    bg: 'bg-beige/65',
    accent: 'border-charcoal/18',
    line: 'bg-burgundy/40',
    ink: 'text-charcoal',
    sub: 'text-charcoal/64',
  },
};

/**
 * Editorial image frame with optional GSAP desktop parallax and graceful
 * architectural fallback plate whenever temporary photography is absent.
 */
export function EditorialMedia({
  asset,
  aspectClass = 'aspect-[3/4]',
  parallax = false,
  parallaxDistance = 24,
  placeholderTone = 'beige',
  placeholderLabel = 'Photography Pending',
  placeholderSublabel,
  showCaption = true,
  reveal = true,
  imageClassName = '',
  className = '',
  priority = false,
}) {
  const mediaRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  useParallax(parallax ? mediaRef : { current: null }, parallaxDistance);

  const shouldRenderFallback = !asset?.src || hasError;
  const theme = PLACEHOLDER_THEMES[placeholderTone] || PLACEHOLDER_THEMES.beige;
  const cornerAccent =
    placeholderTone === 'beige' ? 'border-charcoal/25' : 'border-gold/55';

  return (
    <figure className={`m-0 ${className}`}>
      <div
        data-reveal-image={reveal ? '' : undefined}
        className={`relative w-full overflow-hidden ${aspectClass} ${
          shouldRenderFallback ? theme.bg : 'bg-charcoal/8'
        }`}
      >
        {!shouldRenderFallback ? (
          <img
            ref={mediaRef}
            src={asset.src}
            alt={asset.alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
              parallax ? 'scale-[1.09] will-change-transform' : 'group-hover:scale-[1.03]'
            } ${imageClassName}`}
          />
        ) : (
          <div
            ref={mediaRef}
            role="img"
            aria-label={asset?.alt || placeholderLabel}
            className="relative flex h-full w-full flex-col justify-between p-6 sm:p-8"
          >
            {/* Subtle editorial crop corner marks */}
            <span aria-hidden="true" className={`pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l ${cornerAccent}`} />
            <span aria-hidden="true" className={`pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r ${cornerAccent}`} />
            <span aria-hidden="true" className={`pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l ${cornerAccent}`} />
            <span aria-hidden="true" className={`pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r ${cornerAccent}`} />
            <div className="flex items-center justify-between gap-4">
              <span className={`font-sans text-[0.68rem] tracking-[0.22em] uppercase ${theme.sub}`}>
                Placeholder Frame
              </span>
              <span className={`h-px flex-1 ${theme.line}`} aria-hidden="true" />
              <span className={`font-sans text-[0.68rem] tracking-[0.16em] uppercase ${theme.sub}`}>
                {asset?.aspect || '3 / 4'}
              </span>
            </div>

            <div className={`my-auto border-y py-8 ${theme.accent}`}>
              <p className={`font-display text-[clamp(1.65rem,2.6vw,2.35rem)] leading-[1.12] ${theme.ink}`}>
                {placeholderLabel}
              </p>
              {placeholderSublabel && (
                <p className={`mt-3 max-w-[34ch] text-[0.88rem] leading-[1.55] ${theme.sub}`}>
                  {placeholderSublabel}
                </p>
              )}
            </div>

            <p className={`font-sans text-[0.68rem] tracking-[0.18em] uppercase ${theme.sub}`}>
              {asset?.expectedPath
                ? `Drop photo at client/public${asset.expectedPath}`
                : 'Replace in client/public/images/'}
            </p>
          </div>
        )}
      </div>

      {showCaption && asset?.caption && (
        <figcaption className="mt-3 flex items-center justify-between gap-4 text-[0.76rem] leading-[1.5] text-charcoal/56">
          <span>{asset.caption}</span>
          {asset.isPlaceholder && (
            <span className="shrink-0 font-sans text-[0.65rem] tracking-[0.18em] uppercase text-burgundy/80">
              Placeholder
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
