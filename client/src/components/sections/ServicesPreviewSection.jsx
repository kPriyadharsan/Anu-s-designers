import { useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { SectionHeader } from '../common/SectionHeader.jsx';
import { EditorialMedia } from '../common/EditorialMedia.jsx';
import { HairlineLink } from '../common/HairlineLink.jsx';
import {
  SERVICES_DATA,
  SERVICES_HOME_CONTENT,
  UNCONFIRMED_SERVICE_SLOTS,
} from '../../data/siteContent.js';

export function ServicesPreviewSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-ivory text-ink"
    >
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow={SERVICES_HOME_CONTENT.eyebrow}
              heading={SERVICES_HOME_CONTENT.heading}
              summary={SERVICES_HOME_CONTENT.summary}
            />
          </div>
          <div data-reveal className="lg:col-span-4 lg:flex lg:justify-end">
            <HairlineLink to={SERVICES_HOME_CONTENT.cta.to} tone="peacock">
              {SERVICES_HOME_CONTENT.cta.label}
            </HairlineLink>
          </div>
        </div>

        {/* Two confirmed disciplines in crisp white editorial cards */}
        <div className="mt-14 grid gap-10 border-t border-border pt-12 md:grid-cols-2 lg:mt-16 lg:gap-12">
          {SERVICES_DATA.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col border border-border bg-white p-5 sm:p-7"
            >
              <EditorialMedia
                asset={service.media}
                aspectClass="aspect-[4/5]"
                scrollScale
                showCaption={false}
              />

              <div className="mt-6 flex items-baseline justify-between gap-4">
                <span className="font-display text-[0.75rem] font-semibold tracking-[0.12em] text-peacock">
                  {service.number}
                </span>
                <span className="editorial-eyebrow text-wine">
                  {service.status}
                </span>
              </div>

              <h3 className="type-subheading mt-3 text-[clamp(1.7rem,2.8vw,2.35rem)] text-ink">
                {service.title}
              </h3>

              <p className="type-body mt-4 mb-6 max-w-[48ch] text-ink-secondary">
                {service.shortDescription}
              </p>

              <div className="mt-auto border-t border-border pt-4">
                <HairlineLink to={`/services#${service.id}`} tone="peacock">
                  Explore {service.title}
                </HairlineLink>
              </div>
            </article>
          ))}
        </div>

        {/* Pending owner confirmation strip */}
        <div data-reveal className="mt-16 border-t border-border pt-10">
          <p className="editorial-eyebrow text-ink-secondary">
            Other Options — Waiting for Owner Confirmation
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UNCONFIRMED_SERVICE_SLOTS.map((slot) => (
              <div key={slot.id} className="border-t border-border pt-4">
                <p className="type-editorial-accent text-[1.45rem] leading-[1.2] text-ink">
                  {slot.title}
                </p>
                <p className="type-caption mt-1.5 text-wine">
                  {slot.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
