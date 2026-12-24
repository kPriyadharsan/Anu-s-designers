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
      className="focus-light editorial-section scroll-mt-[var(--nav-height)] bg-peacock text-ivory"
    >
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal className="editorial-eyebrow mb-4 text-gold-on-dark">
              {ENQUIRY_CTA_CONTENT.eyebrow}
            </p>
            <h2
              data-reveal
              className="type-page max-w-[14ch] text-ivory"
            >
              {ENQUIRY_CTA_CONTENT.heading}
            </h2>
            <p
              data-reveal
              className="type-body-lg mt-[var(--gap-heading-body)] max-w-[48ch] text-sage/92"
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
              className="group inline-flex min-h-[48px] w-full items-center justify-between gap-4 border border-white bg-white px-7 py-3 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-peacock-deep transition-colors duration-300 hover:border-sage hover:bg-sage sm:w-auto sm:justify-center"
            >
              <span>{ENQUIRY_CTA_CONTENT.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>

            <div
              className="inline-flex w-full flex-col gap-1.5 border border-border/35 bg-peacock-deep/45 px-6 py-4 text-left sm:w-auto sm:max-w-[24rem]"
              aria-label="WhatsApp contact placeholder"
            >
              <span className="inline-flex items-center gap-2 editorial-eyebrow text-gold-on-dark">
                <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                {ENQUIRY_CTA_CONTENT.whatsappPlaceholder.label}
              </span>
              <span className="type-caption text-sage/86">
                {ENQUIRY_CTA_CONTENT.whatsappPlaceholder.note}
              </span>
            </div>
          </div>
        </div>

        <dl
          data-reveal
          className="mt-14 grid gap-8 border-t border-border/25 pt-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
            <div key={item.label}>
              <dt className="editorial-eyebrow text-gold-on-dark">
                {item.label}
              </dt>
              <dd className="type-body mt-2 text-ivory/90">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
