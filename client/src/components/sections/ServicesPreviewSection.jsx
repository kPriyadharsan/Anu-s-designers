import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { SectionHeader } from '../common/SectionHeader.jsx';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { SERVICES_PREVIEW_CONTENT } from '../../data/siteContent.js';

export function ServicesPreviewSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-charcoal text-ivory"
    >
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow={SERVICES_PREVIEW_CONTENT.eyebrow}
              heading={SERVICES_PREVIEW_CONTENT.heading}
              summary={SERVICES_PREVIEW_CONTENT.summary}
              tone="light"
            />
          </div>
          <div data-reveal className="lg:col-span-4 lg:flex lg:justify-end">
            <HairlineLink to={SERVICES_PREVIEW_CONTENT.cta.to} tone="light">
              {SERVICES_PREVIEW_CONTENT.cta.label}
            </HairlineLink>
          </div>
        </div>

        <ul className="mt-16 border-t border-ivory/15 sm:mt-20">
          {SERVICES_PREVIEW_CONTENT.items.map((service) => (
            <li
              key={service.number}
              data-reveal
              className="group grid gap-5 border-b border-ivory/15 py-9 transition-colors duration-300 hover:bg-ivory/[0.025] md:grid-cols-12 md:items-baseline md:gap-8 md:py-11"
            >
              <span className="font-sans text-[0.76rem] font-medium tracking-[0.22em] text-gold md:col-span-1">
                {service.number}
              </span>

              <div className="md:col-span-5">
                <h3
                  className={`font-display text-[clamp(1.75rem,3vw,2.6rem)] font-normal leading-[1.1] ${
                    service.isConfirmed ? 'text-ivory' : 'italic text-ivory/58'
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`mt-2 font-sans text-[0.68rem] tracking-[0.2em] uppercase ${
                    service.isConfirmed ? 'text-gold/85' : 'text-ivory/45'
                  }`}
                >
                  {service.status}
                </p>
              </div>

              <p className="max-w-[46ch] text-[0.96rem] leading-[1.7] text-ivory/72 md:col-span-6">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
