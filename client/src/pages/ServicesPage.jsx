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
        reverse ? 'bg-sage' : 'bg-ivory'
      } text-ink`}
    >
      <div className="editorial-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className="border border-border bg-white p-3 sm:p-4">
              <EditorialMedia
                asset={service.craftMedia || service.media}
                aspectClass={reverse ? 'aspect-square' : 'aspect-[4/5]'}
                parallax
                parallaxDistance={18}
              />
            </div>
          </div>

          <div
            className={`lg:col-span-6 ${
              reverse ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
            }`}
          >
            <div data-reveal className="flex items-center gap-4">
              <span className="font-display text-[0.75rem] font-semibold tracking-[0.12em] text-peacock">
                {service.number}
              </span>
              <span className="h-px w-8 shrink-0 bg-gold" aria-hidden="true" />
              <span className="editorial-eyebrow text-wine">
                {service.status}
              </span>
            </div>

            <h2
              data-reveal
              className="type-section mt-5 text-ink"
            >
              {service.title}
            </h2>

            <p
              data-reveal
              className="type-body-lg mt-[var(--gap-heading-body)] max-w-[50ch] text-ink-secondary"
            >
              {service.fullDescription}
            </p>

            <div data-reveal className="mt-9 border-t border-border pt-7">
              <h3 className="editorial-eyebrow text-peacock">
                What You Can Enquire About
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {service.enquireTopics.map((topic) => (
                  <li
                    key={topic}
                    className="type-body flex items-start gap-3 text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p
              data-reveal
              className="type-editorial-accent mt-7 border-l-2 border-gold pl-4 text-[1.18rem] leading-[1.52] text-ink-secondary"
            >
              {service.note}
            </p>

            <div data-reveal className="mt-[var(--gap-body-cta)]">
              <Link
                to={`/enquire?service=${encodeURIComponent(service.id)}`}
                className="group btn-editorial-primary"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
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
  useDocumentTitle(
    "Services — Anu's Designers | Salem",
    "Explore the two confirmed services at Anu's Designers in Salem: Hand Embroidery Works and Ladies Tailoring."
  );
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
        note="Prices and timelines are shared directly during enquiry."
      />

      {/* Quick anchor navigation on crisp white plane */}
      <section ref={introRef} className="border-b border-border bg-white py-12 sm:py-16">
        <div className="editorial-container grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal className="editorial-eyebrow text-peacock">
              {SERVICES_PAGE_CONTENT.intro.eyebrow}
            </p>
            <h2
              data-reveal
              className="type-subheading mt-4 max-w-[20ch] text-[clamp(1.85rem,3.2vw,2.6rem)] text-ink"
            >
              {SERVICES_PAGE_CONTENT.intro.heading}
            </h2>
            <p
              data-reveal
              className="type-body mt-4 max-w-[56ch] text-ink-secondary"
            >
              {SERVICES_PAGE_CONTENT.intro.body}
            </p>
          </div>

          <div
            data-reveal
            className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end"
          >
            {SERVICES_DATA.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="btn-editorial-secondary"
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

      {/* Pending owner confirmation index on light ivory ground */}
      <section ref={pendingRef} className="editorial-section border-t border-border bg-ivory text-ink">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={SERVICES_PAGE_CONTENT.pendingSection.eyebrow}
            heading={SERVICES_PAGE_CONTENT.pendingSection.heading}
            summary={SERVICES_PAGE_CONTENT.pendingSection.summary}
          />

          <ul className="mt-14 border-t border-border">
            {UNCONFIRMED_SERVICE_SLOTS.map((slot, idx) => (
              <li
                key={slot.id}
                data-reveal
                className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-display text-[0.75rem] font-semibold tracking-[0.12em] text-peacock md:col-span-1">
                  0{idx + 3}
                </span>
                <div className="md:col-span-4">
                  <h3 className="type-editorial-accent text-[1.9rem] leading-[1.15] text-ink">
                    {slot.title}
                  </h3>
                  <p className="editorial-eyebrow mt-1.5 text-wine">
                    {slot.status}
                  </p>
                </div>
                <p className="type-body max-w-[52ch] text-ink-secondary md:col-span-7">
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
