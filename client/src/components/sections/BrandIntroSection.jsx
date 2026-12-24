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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p data-reveal className="editorial-eyebrow mb-5 text-burgundy">
              {BRAND_INTRO_CONTENT.eyebrow}
            </p>
            <h2
              data-reveal
              className="max-w-[14ch] font-display text-[clamp(2.5rem,5.4vw,4.8rem)] font-normal leading-[1.03] tracking-[-0.02em] text-charcoal"
            >
              {BRAND_INTRO_CONTENT.heading}
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-6 lg:pl-6">
            <p
              data-reveal
              className="max-w-[48ch] text-[1.08rem] leading-[1.75] text-charcoal/82 sm:text-[1.16rem]"
            >
              {BRAND_INTRO_CONTENT.lead}
            </p>

            <div
              data-reveal
              className="mt-8 border-l border-gold pl-5 text-[0.9rem] leading-[1.65] text-charcoal/62"
            >
              <span className="mb-1.5 block font-sans text-[0.68rem] font-medium tracking-[0.2em] uppercase text-burgundy">
                Content Placeholder
              </span>
              {BRAND_INTRO_CONTENT.placeholderNotice}
            </div>
          </div>
        </div>

        <dl
          data-reveal
          className="mt-16 grid gap-8 border-t border-beige pt-10 sm:mt-20 md:grid-cols-3 md:gap-12"
        >
          {BRAND_INTRO_CONTENT.details.map((item) => (
            <div key={item.label}>
              <dt className="font-sans text-[0.68rem] font-medium tracking-[0.22em] uppercase text-charcoal/52">
                {item.label}
              </dt>
              <dd className="mt-2.5 font-display text-[1.4rem] leading-[1.3] text-charcoal sm:text-[1.5rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
