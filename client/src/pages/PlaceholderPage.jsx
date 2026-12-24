import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { HairlineLink } from '../components/common/HairlineLink.jsx';
import { UPCOMING_PAGES } from '../data/siteContent.js';

export function PlaceholderPage({ pageKey }) {
  const content = UPCOMING_PAGES[pageKey] || UPCOMING_PAGES.enquire;
  useDocumentTitle(`${content.title} — Anu's Designers`);

  return (
    <section className="editorial-section min-h-[75vh] bg-ivory pt-36 text-charcoal sm:pt-44">
      <div className="editorial-container">
        <div className="max-w-[46rem]">
          <p className="editorial-eyebrow mb-5 text-burgundy">
            {content.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.8rem,6vw,5rem)] font-normal leading-[1.04] text-charcoal">
            {content.title}
          </h1>
          <p className="mt-7 max-w-[52ch] text-[1.08rem] leading-[1.75] text-charcoal/76">
            {content.description}
          </p>

          <div className="mt-10 border-l border-gold pl-5 text-[0.9rem] leading-[1.65] text-charcoal/62">
            Scope note: M01 establishes the architectural foundation, design system,
            motion language, and homepage shell only. Full page content and workflows
            begin in subsequent approved milestones.
          </div>

          <div className="mt-12">
            <HairlineLink to="/" tone="dark">
              Return to Homepage
            </HairlineLink>
          </div>
        </div>
      </div>
    </section>
  );
}
