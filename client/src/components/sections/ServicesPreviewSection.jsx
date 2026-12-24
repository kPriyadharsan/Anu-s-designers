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
      className="editorial-section scroll-mt-[var(--nav-height)] bg-charcoal text-ivory"
    >
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow={SERVICES_HOME_CONTENT.eyebrow}
              heading={SERVICES_HOME_CONTENT.heading}
              summary={SERVICES_HOME_CONTENT.summary}
              tone="light"
            />
          </div>
          <div data-reveal className="lg:col-span-4 lg:flex lg:justify-end">
            <HairlineLink to={SERVICES_HOME_CONTENT.cta.to} tone="light">
              {SERVICES_HOME_CONTENT.cta.label}
            </HairlineLink>
          </div>
        </div>

        {/* Two confirmed discipline visual bands */}
        <div className="mt-16 grid gap-12 border-t border-ivory/15 pt-14 md:grid-cols-2 lg:mt-20 lg:gap-14">
          {SERVICES_DATA.map((service) => (
            <article key={service.id} className="group flex flex-col">
              <EditorialMedia
                asset={service.media}
                aspectClass="aspect-[4/3]"
                scrollScale
                showCaption={false}
              />

              <div className="mt-7 flex items-baseline justify-between gap-4">
                <span className="font-sans text-[0.72rem] font-medium tracking-[0.22em] text-gold">
                  {service.number}
                </span>
                <span className="font-sans text-[0.66rem] tracking-[0.2em] uppercase text-gold/80">
                  {service.status}
                </span>
              </div>

              <h3 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.08] text-ivory">
                {service.title}
              </h3>

              <p className="mt-4 mb-6 max-w-[46ch] text-[0.98rem] leading-[1.72] text-ivory/74">
                {service.shortDescription}
              </p>

              <div className="mt-4 border-t border-ivory/12 pt-5">
                <HairlineLink to={`/services#${service.id}`} tone="light">
                  Explore {service.title}
                </HairlineLink>
              </div>
            </article>
          ))}
        </div>

        {/* Pending owner confirmation strip */}
        <div data-reveal className="mt-16 border-t border-ivory/15 pt-10">
          <p className="editorial-eyebrow text-ivory/52">
            Pending Owner Confirmation — No Unverified Services Claimed
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UNCONFIRMED_SERVICE_SLOTS.map((slot) => (
              <div key={slot.id} className="border-t border-ivory/12 pt-4">
                <p className="font-display text-[1.35rem] italic text-ivory/68">
                  {slot.title}
                </p>
                <p className="mt-1.5 font-sans text-[0.66rem] tracking-[0.16em] uppercase text-ivory/45">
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
