import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { BRAND_STATEMENT_CONTENT } from '../../data/siteContent.js';

export function BrandStatementSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-label="Editorial statement"
      className="editorial-section border-t border-beige bg-ivory text-charcoal"
    >
      <div className="editorial-container-standard flex flex-col items-center text-center">
        <p data-reveal className="editorial-eyebrow text-burgundy">
          {BRAND_STATEMENT_CONTENT.eyebrow}
        </p>

        <blockquote
          data-reveal
          className="type-editorial-accent mt-7 max-w-[14ch] text-[clamp(2.9rem,6.8vw,5.75rem)] font-light leading-[1.03] text-charcoal"
        >
          &ldquo;{BRAND_STATEMENT_CONTENT.quote}&rdquo;
        </blockquote>

        <div data-reveal className="mt-9 flex items-center gap-4" aria-hidden="true">
          <span className="h-px w-12 bg-gold/80" />
          <span className="h-1.5 w-1.5 rotate-45 border border-burgundy/75" />
          <span className="h-px w-12 bg-gold/80" />
        </div>

        <p
          data-reveal
          className="type-caption mt-5 max-w-[46ch] text-charcoal/70"
        >
          {BRAND_STATEMENT_CONTENT.attribution}
        </p>
      </div>
    </section>
  );
}
