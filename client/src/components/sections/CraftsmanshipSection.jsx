import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { SectionHeader } from '../common/SectionHeader.jsx';
import { EditorialMedia } from '../common/EditorialMedia.jsx';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { CRAFTSMANSHIP_HOME_CONTENT } from '../../data/siteContent.js';

function HandEmbroideryBand({ item }) {
  const rowRef = useRef(null);
  useScrollReveal(rowRef, { start: 'top 82%' });

  return (
    <article
      ref={rowRef}
      className="grid items-center gap-10 border-t border-charcoal/12 pt-12 lg:grid-cols-12 lg:gap-14 lg:pt-16"
    >
      <div className="lg:col-span-7">
        <EditorialMedia
          asset={item.media}
          aspectClass="aspect-[4/5] sm:aspect-[5/6]"
          parallax
          parallaxDistance={20}
        />
      </div>

      <div className="flex flex-col lg:col-span-5 lg:pl-6">
        <div data-reveal className="flex items-center gap-4">
          <span className="font-display text-[1.7rem] italic leading-none text-burgundy">
            {item.roman}
          </span>
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="editorial-eyebrow text-charcoal/60">{item.label}</span>
        </div>

        <h3
          data-reveal
          className="mt-6 max-w-[13ch] font-display text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.05] text-charcoal"
        >
          {item.title}
        </h3>

        <p
          data-reveal
          className="mt-6 max-w-[42ch] text-[1rem] leading-[1.76] text-charcoal/76 sm:text-[1.04rem]"
        >
          {item.description}
        </p>

        <p
          data-reveal
          className="mt-6 border-l border-gold pl-4 font-display text-[1.02rem] italic leading-[1.55] text-charcoal/58"
        >
          {item.note}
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

function LadiesTailoringBand({ item }) {
  const rowRef = useRef(null);
  useScrollReveal(rowRef, { start: 'top 82%' });

  return (
    <article
      ref={rowRef}
      className="grid items-center gap-10 bg-ivory p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14"
    >
      <div className="order-2 flex flex-col lg:order-1 lg:col-span-5 lg:pr-6">
        <div data-reveal className="flex items-center gap-4">
          <span className="font-display text-[1.7rem] italic leading-none text-burgundy">
            {item.roman}
          </span>
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="editorial-eyebrow text-charcoal/60">{item.label}</span>
        </div>

        <h3
          data-reveal
          className="mt-6 max-w-[13ch] font-display text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.05] text-charcoal"
        >
          {item.title}
        </h3>

        <p
          data-reveal
          className="mt-6 max-w-[42ch] text-[1rem] leading-[1.76] text-charcoal/76 sm:text-[1.04rem]"
        >
          {item.description}
        </p>

        <p
          data-reveal
          className="mt-6 border-l border-gold pl-4 font-display text-[1.02rem] italic leading-[1.55] text-charcoal/58"
        >
          {item.note}
        </p>

        <div data-reveal className="mt-9">
          <HairlineLink to={item.cta.to} tone="dark">
            {item.cta.label}
          </HairlineLink>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-7">
        <EditorialMedia
          asset={item.media}
          aspectClass="aspect-[4/3] sm:aspect-[5/4]"
          scrollScale
        />
      </div>
    </article>
  );
}

export function CraftsmanshipSection() {
  const headerRef = useRef(null);
  useScrollReveal(headerRef);

  const [embroidery, tailoring] = CRAFTSMANSHIP_HOME_CONTENT.items;

  return (
    <section
      id="craftsmanship"
      className="editorial-section scroll-mt-[var(--nav-height)] bg-beige/32 text-charcoal"
    >
      <div className="editorial-container">
        <div ref={headerRef} className="mb-12 sm:mb-16">
          <SectionHeader
            eyebrow={CRAFTSMANSHIP_HOME_CONTENT.eyebrow}
            heading={CRAFTSMANSHIP_HOME_CONTENT.heading}
            summary={CRAFTSMANSHIP_HOME_CONTENT.summary}
          />
        </div>

        <div className="flex flex-col gap-16 lg:gap-20">
          {embroidery && <HandEmbroideryBand item={embroidery} />}
          {tailoring && <LadiesTailoringBand item={tailoring} />}
        </div>
      </div>
    </section>
  );
}
