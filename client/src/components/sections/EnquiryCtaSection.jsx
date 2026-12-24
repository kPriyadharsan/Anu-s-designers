import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { ENQUIRY_CTA_CONTENT } from '../../data/siteContent.js';

export function EnquiryCtaSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="enquire"
      ref={sectionRef}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-burgundy text-ivory"
    >
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p data-reveal className="editorial-eyebrow mb-5 text-gold">
              {ENQUIRY_CTA_CONTENT.eyebrow}
            </p>
            <h2
              data-reveal
              className="max-w-[14ch] font-display text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-ivory"
            >
              {ENQUIRY_CTA_CONTENT.heading}
            </h2>
            <p
              data-reveal
              className="mt-7 max-w-[48ch] text-[1.05rem] leading-[1.75] text-ivory/80"
            >
              {ENQUIRY_CTA_CONTENT.body}
            </p>
          </div>

          <div data-reveal className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              to={ENQUIRY_CTA_CONTENT.primaryCta.to}
              className="group inline-flex items-center gap-4 border border-gold/75 px-8 py-4 font-sans text-[0.75rem] font-medium tracking-[0.2em] uppercase text-ivory transition-colors duration-300 hover:bg-ivory hover:text-burgundy hover:border-ivory"
            >
              <span>{ENQUIRY_CTA_CONTENT.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <dl
          data-reveal
          className="mt-16 grid gap-8 border-t border-ivory/20 pt-10 sm:mt-20 md:grid-cols-3 md:gap-12"
        >
          {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
            <div key={item.label}>
              <dt className="font-sans text-[0.68rem] font-medium tracking-[0.22em] uppercase text-gold/90">
                {item.label}
              </dt>
              <dd className="mt-2.5 text-[0.95rem] leading-[1.6] text-ivory/78">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
