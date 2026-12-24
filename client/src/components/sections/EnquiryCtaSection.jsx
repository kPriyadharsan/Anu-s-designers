import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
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
          <div className="lg:col-span-7">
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
              className="mt-7 max-w-[48ch] text-[1.04rem] leading-[1.75] text-ivory/82"
            >
              {ENQUIRY_CTA_CONTENT.body}
            </p>
          </div>

          <div
            data-reveal
            className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end"
          >
            <Link
              to={ENQUIRY_CTA_CONTENT.primaryCta.to}
              className="group inline-flex w-full items-center justify-between gap-4 border border-ivory bg-ivory px-8 py-4 font-sans text-[0.74rem] font-medium tracking-[0.2em] uppercase text-burgundy transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-charcoal sm:w-auto sm:justify-center"
            >
              <span>{ENQUIRY_CTA_CONTENT.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </Link>

            <div
              className="inline-flex w-full flex-col gap-1 border border-ivory/28 px-6 py-3.5 text-left sm:w-auto"
              aria-label="WhatsApp contact placeholder"
            >
              <span className="inline-flex items-center gap-2 font-sans text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold/90">
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {ENQUIRY_CTA_CONTENT.whatsappPlaceholder.label}
              </span>
              <span className="text-[0.78rem] leading-[1.5] text-ivory/66">
                {ENQUIRY_CTA_CONTENT.whatsappPlaceholder.note}
              </span>
            </div>
          </div>
        </div>

        <dl
          data-reveal
          className="mt-16 grid gap-8 border-t border-ivory/20 pt-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
            <div key={item.label}>
              <dt className="font-sans text-[0.66rem] font-medium tracking-[0.22em] uppercase text-gold/90">
                {item.label}
              </dt>
              <dd className="mt-2.5 text-[0.94rem] leading-[1.6] text-ivory/80">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
