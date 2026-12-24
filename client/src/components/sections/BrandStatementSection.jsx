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
      <div className="editorial-container flex flex-col items-center text-center">
        <p data-reveal className="editorial-eyebrow text-burgundy">
          {BRAND_STATEMENT_CONTENT.eyebrow}
        </p>

        <blockquote
          data-reveal
          className="mt-7 max-w-[14ch] font-display text-[clamp(3rem,8vw,6.8rem)] font-light italic leading-[1.01] tracking-[-0.025em] text-charcoal"
        >
          &ldquo;{BRAND_STATEMENT_CONTENT.quote}&rdquo;
        </blockquote>

        <div data-reveal className="mt-10 flex items-center gap-4" aria-hidden="true">
          <span className="h-px w-12 bg-gold/75" />
          <span className="h-1.5 w-1.5 rotate-45 border border-burgundy/70" />
          <span className="h-px w-12 bg-gold/75" />
        </div>

        <p
          data-reveal
          className="mt-6 max-w-[44ch] font-sans text-[0.7rem] tracking-[0.18em] uppercase text-charcoal/50"
        >
          {BRAND_STATEMENT_CONTENT.attribution}
        </p>
      </div>
    </section>
  );
}
