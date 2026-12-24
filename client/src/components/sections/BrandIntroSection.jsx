import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { BRAND_INTRO_CONTENT } from '../../data/siteContent.js';

export function BrandIntroSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-ivory text-charcoal"
    >
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div data-reveal className="mb-4 flex items-center gap-3.5">
              <span className="h-px w-8 shrink-0 bg-burgundy/60" aria-hidden="true" />
              <p className="editorial-eyebrow text-burgundy">
                {BRAND_INTRO_CONTENT.eyebrow}
              </p>
            </div>
            <h2
              data-reveal
              className="type-section max-w-[14ch] text-charcoal"
            >
              {BRAND_INTRO_CONTENT.heading}
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-6 lg:pl-8">
            <p
              data-reveal
              className="type-body-lg max-w-[48ch] text-charcoal/82"
            >
              {BRAND_INTRO_CONTENT.lead}
            </p>

            <p
              data-reveal
              className="type-editorial-accent mt-6 border-l border-gold pl-5 text-[1.22rem] leading-[1.5] text-charcoal/72"
            >
              {BRAND_INTRO_CONTENT.note}
            </p>
          </div>
        </div>

        <dl
          data-reveal
          className="mt-14 grid gap-8 border-t border-beige pt-9 sm:mt-16 md:grid-cols-3 md:gap-12"
        >
          {BRAND_INTRO_CONTENT.details.map((item) => (
            <div key={item.label}>
              <dt className="editorial-eyebrow text-charcoal/68">
                {item.label}
              </dt>
              <dd className="type-subheading mt-2 text-charcoal">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
