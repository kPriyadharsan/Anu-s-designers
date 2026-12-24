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
            <div data-reveal className="mb-5 flex items-center gap-3.5">
              <span className="h-px w-8 bg-burgundy/60" aria-hidden="true" />
              <p className="editorial-eyebrow text-burgundy">
                {BRAND_INTRO_CONTENT.eyebrow}
              </p>
            </div>
            <h2
              data-reveal
              className="max-w-[13ch] font-display text-[clamp(2.6rem,5.4vw,4.7rem)] font-normal leading-[1.03] tracking-[-0.02em] text-charcoal"
            >
              {BRAND_INTRO_CONTENT.heading}
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:col-span-6 lg:pl-8">
            <p
              data-reveal
              className="max-w-[46ch] text-[1.06rem] leading-[1.78] text-charcoal/82 sm:text-[1.14rem]"
            >
              {BRAND_INTRO_CONTENT.lead}
            </p>

            <p
              data-reveal
              className="mt-7 border-l border-gold pl-5 font-display text-[1.08rem] italic leading-[1.55] text-charcoal/62"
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
              <dt className="font-sans text-[0.66rem] font-medium tracking-[0.22em] uppercase text-charcoal/52">
                {item.label}
              </dt>
              <dd className="mt-2 font-display text-[1.38rem] leading-[1.3] text-charcoal sm:text-[1.48rem]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
