import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { PageHero } from '../components/common/PageHero.jsx';
import { EditorialMedia } from '../components/common/EditorialMedia.jsx';
import { SectionHeader } from '../components/common/SectionHeader.jsx';
import { EnquiryCtaSection } from '../components/sections/EnquiryCtaSection.jsx';
import {
  SERVICES_DATA,
  SERVICES_PAGE_CONTENT,
  UNCONFIRMED_SERVICE_SLOTS,
} from '../data/siteContent.js';

function ServiceFeatureSection({ service, reverse = false }) {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id={service.id}
      ref={sectionRef}
      className={`editorial-section scroll-mt-[var(--nav-height)] ${
        reverse ? 'bg-beige/28' : 'bg-ivory'
      } text-charcoal`}
    >
      <div className="editorial-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
            <EditorialMedia
              asset={service.craftMedia || service.media}
              aspectClass={reverse ? 'aspect-square' : 'aspect-[4/3]'}
              parallax
              parallaxDistance={18}
            />
          </div>

          <div
            className={`lg:col-span-6 ${
              reverse ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
            }`}
          >
            <div data-reveal className="flex items-center gap-4">
              <span className="font-sans text-[0.74rem] font-medium tracking-[0.22em] text-burgundy">
                {service.number}
              </span>
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="editorial-eyebrow text-charcoal/58">
                {service.status}
              </span>
            </div>

            <h2
              data-reveal
              className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] font-normal leading-[1.04] text-charcoal"
            >
              {service.title}
            </h2>

            <p
              data-reveal
              className="mt-6 max-w-[48ch] text-[1.04rem] leading-[1.78] text-charcoal/78"
            >
              {service.fullDescription}
            </p>

            <div data-reveal className="mt-10 border-t border-charcoal/14 pt-7">
              <h3 className="editorial-eyebrow text-burgundy">
                What You Can Enquire About
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {service.enquireTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 text-[0.96rem] leading-[1.6] text-charcoal/78"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p
              data-reveal
              className="mt-8 border-l border-gold pl-4 font-display text-[1rem] italic leading-[1.6] text-charcoal/62"
            >
              {service.note}
            </p>

            <div data-reveal className="mt-10">
              <Link
                to={`/enquire?service=${encodeURIComponent(service.id)}`}
                className="group inline-flex items-center gap-4 border border-charcoal bg-charcoal px-7 py-4 font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-ivory transition-colors duration-300 hover:border-burgundy hover:bg-burgundy"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  useDocumentTitle("Services — Anu's Designers | Salem");
  const introRef = useRef(null);
  const pendingRef = useRef(null);
  useScrollReveal(introRef);
  useScrollReveal(pendingRef);

  return (
    <>
      <PageHero
        eyebrow={SERVICES_PAGE_CONTENT.hero.eyebrow}
        title={SERVICES_PAGE_CONTENT.hero.title}
        subtitle={SERVICES_PAGE_CONTENT.hero.subtitle}
        note="No prices, delivery estimates, or unverified service claims are published here."
      />

      {/* Quick anchor navigation */}
      <section ref={introRef} className="border-b border-beige bg-ivory py-12 sm:py-16">
        <div className="editorial-container grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal className="editorial-eyebrow text-burgundy">
              {SERVICES_PAGE_CONTENT.intro.eyebrow}
            </p>
            <h2
              data-reveal
              className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] text-charcoal"
            >
              {SERVICES_PAGE_CONTENT.intro.heading}
            </h2>
            <p
              data-reveal
              className="mt-4 max-w-[54ch] text-[0.98rem] leading-[1.72] text-charcoal/74"
            >
              {SERVICES_PAGE_CONTENT.intro.body}
            </p>
          </div>

          <div
            data-reveal
            className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end"
          >
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="border border-charcoal/20 px-5 py-3 font-sans text-[0.7rem] font-medium tracking-[0.18em] uppercase text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
              >
                {service.number} · {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Confirmed service sections */}
      {SERVICES_DATA.map((service, idx) => (
        <ServiceFeatureSection
          key={service.id}
          service={service}
          reverse={idx % 2 === 1}
        />
      ))}

      {/* Pending owner confirmation index */}
      <section ref={pendingRef} className="editorial-section bg-charcoal text-ivory">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={SERVICES_PAGE_CONTENT.pendingSection.eyebrow}
            heading={SERVICES_PAGE_CONTENT.pendingSection.heading}
            summary={SERVICES_PAGE_CONTENT.pendingSection.summary}
            tone="light"
          />

          <ul className="mt-14 border-t border-ivory/15">
            {UNCONFIRMED_SERVICE_SLOTS.map((slot, idx) => (
              <li
                key={slot.id}
                data-reveal
                className="grid gap-4 border-b border-ivory/15 py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-sans text-[0.72rem] tracking-[0.22em] text-gold/80 md:col-span-1">
                  0{idx + 3}
                </span>
                <div className="md:col-span-4">
                  <h3 className="font-display text-[1.9rem] font-normal italic text-ivory/82">
                    {slot.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[0.66rem] tracking-[0.18em] uppercase text-gold/75">
                    {slot.status}
                  </p>
                </div>
                <p className="max-w-[50ch] text-[0.95rem] leading-[1.7] text-ivory/68 md:col-span-7">
                  {slot.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}

export default ServicesPage;
