import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { SectionHeader } from '../common/SectionHeader.jsx';
import { EditorialMedia } from '../common/EditorialMedia.jsx';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { CRAFTSMANSHIP_CONTENT } from '../../data/siteContent.js';

function CraftsmanshipRow({ item, reverse = false }) {
  const rowRef = useRef(null);
  useScrollReveal(rowRef, { start: 'top 82%' });

  return (
    <article
      ref={rowRef}
      className="grid items-center gap-10 border-t border-charcoal/12 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16"
    >
      <div
        className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <EditorialMedia
          asset={item.media}
          aspectClass="aspect-[3/4]"
          parallax
          parallaxDistance={20}
          placeholderTone={reverse ? 'beige' : 'burgundy'}
          placeholderLabel={item.label}
          placeholderSublabel={item.placeholderNote}
        />
      </div>

      <div
        className={`lg:col-span-6 ${
          reverse ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'
        }`}
      >
        <p
          data-reveal
          className="font-display text-[1.5rem] italic text-burgundy"
        >
          {item.index}
        </p>
        <p
          data-reveal
          className="mt-2 editorial-eyebrow text-charcoal/58"
        >
          {item.label}
        </p>
        <h3
          data-reveal
          className="mt-5 max-w-[14ch] font-display text-[clamp(2.1rem,4vw,3.6rem)] font-normal leading-[1.06] text-charcoal"
        >
          {item.title}
        </h3>
        <p
          data-reveal
          className="mt-6 max-w-[44ch] text-[1rem] leading-[1.75] text-charcoal/76 sm:text-[1.05rem]"
        >
          {item.description}
        </p>
        <p
          data-reveal
          className="mt-6 border-l border-gold pl-4 text-[0.86rem] leading-[1.6] text-charcoal/58"
        >
          {item.placeholderNote}
        </p>

        <div data-reveal className="mt-9">
          <HairlineLink to={item.cta.to} tone="dark">
            {item.cta.label}
          </HairlineLink>
        </div>
      </div>
    </article>
  );
}

export function CraftsmanshipSection() {
  const headerRef = useRef(null);
  useScrollReveal(headerRef);

  return (
    <section
      id="craftsmanship"
      className="editorial-section scroll-mt-[var(--nav-height)] bg-beige/30 text-charcoal"
    >
      <div className="editorial-container">
        <div ref={headerRef} className="mb-14 sm:mb-20">
          <SectionHeader
            eyebrow={CRAFTSMANSHIP_CONTENT.eyebrow}
            heading={CRAFTSMANSHIP_CONTENT.heading}
            summary={CRAFTSMANSHIP_CONTENT.summary}
          />
        </div>

        <div className="flex flex-col gap-16 lg:gap-24">
          {CRAFTSMANSHIP_CONTENT.items.map((item, idx) => (
            <CraftsmanshipRow key={item.id} item={item} reverse={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
