import { useRef } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { PageHero } from '../components/common/PageHero.jsx';
import { EditorialMedia } from '../components/common/EditorialMedia.jsx';
import { SectionHeader } from '../components/common/SectionHeader.jsx';
import { HairlineLink } from '../components/common/HairlineLink.jsx';
import { EnquiryCtaSection } from '../components/sections/EnquiryCtaSection.jsx';
import { CRAFT_PAGE_CONTENT } from '../data/siteContent.js';

function EmbroideryChapter({ chapter }) {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section
      id={chapter.id}
      ref={ref}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-ivory text-charcoal"
    >
      <div className="editorial-container grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <EditorialMedia
            asset={chapter.media}
            aspectClass="aspect-[3/4]"
            parallax
            parallaxDistance={20}
          />
        </div>

        <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:pl-8">
          <div>
            <div data-reveal className="flex items-center gap-4">
              <span className="font-sans text-[0.72rem] tracking-[0.22em] text-gold">
                {chapter.number}
              </span>
              <span className="h-px w-8 bg-burgundy/55" aria-hidden="true" />
              <span className="editorial-eyebrow text-burgundy">
                {chapter.eyebrow}
              </span>
            </div>

            <h2
              data-reveal
              className="mt-5 max-w-[14ch] font-display text-[clamp(2.3rem,4.6vw,4.1rem)] font-normal leading-[1.04] text-charcoal"
            >
              {chapter.title}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-[46ch] text-[1.02rem] leading-[1.78] text-charcoal/78"
            >
              {chapter.body}
            </p>
            <p
              data-reveal
              className="mt-6 border-l border-gold pl-4 font-display text-[1.02rem] italic leading-[1.55] text-charcoal/60"
            >
              {chapter.note}
            </p>
            <div data-reveal className="mt-9">
              <HairlineLink to={chapter.cta.to} tone="dark">
                {chapter.cta.label}
              </HairlineLink>
            </div>
          </div>

          <div className="max-w-[20rem] self-start lg:self-end">
            <EditorialMedia
              asset={chapter.secondaryMedia}
              aspectClass="aspect-square"
              scrollScale
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TailoringChapter({ chapter }) {
  const ref = useRef(null);
  useScrollReveal(ref);

  return (
    <section
      id={chapter.id}
      ref={ref}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-beige/30 text-charcoal"
    >
      <div className="editorial-container grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 flex flex-col gap-10 lg:order-1 lg:col-span-5 lg:pr-6">
          <div>
            <div data-reveal className="flex items-center gap-4">
              <span className="font-sans text-[0.72rem] tracking-[0.22em] text-gold">
                {chapter.number}
              </span>
              <span className="h-px w-8 bg-burgundy/55" aria-hidden="true" />
              <span className="editorial-eyebrow text-burgundy">
                {chapter.eyebrow}
              </span>
            </div>

            <h2
              data-reveal
              className="mt-5 max-w-[14ch] font-display text-[clamp(2.3rem,4.6vw,4rem)] font-normal leading-[1.04] text-charcoal"
            >
              {chapter.title}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-[44ch] text-[1.02rem] leading-[1.78] text-charcoal/78"
            >
              {chapter.body}
            </p>
            <p
              data-reveal
              className="mt-6 border-l border-gold pl-4 font-display text-[1.02rem] italic leading-[1.55] text-charcoal/60"
            >
              {chapter.note}
            </p>
            <div data-reveal className="mt-9">
              <HairlineLink to={chapter.cta.to} tone="dark">
                {chapter.cta.label}
              </HairlineLink>
            </div>
          </div>

          <div className="max-w-[18rem] bg-ivory p-4">
            <EditorialMedia
              asset={chapter.secondaryMedia}
              aspectClass="aspect-square"
              showCaption={false}
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <EditorialMedia
            asset={chapter.media}
            aspectClass="aspect-[3/4]"
            parallax
            parallaxDistance={20}
          />
        </div>
      </div>
    </section>
  );
}

export function CraftPage() {
  useDocumentTitle("Our Craft — Anu's Designers | Salem");
  const introRef = useRef(null);
  const detailsRef = useRef(null);
  const storyRef = useRef(null);

  useScrollReveal(introRef);
  useScrollReveal(detailsRef);
  useScrollReveal(storyRef);

  const [embroidery, tailoring] = CRAFT_PAGE_CONTENT.chapters;

  return (
    <>
      <PageHero
        tone="dark"
        eyebrow={CRAFT_PAGE_CONTENT.hero.eyebrow}
        title={CRAFT_PAGE_CONTENT.hero.title}
        subtitle={CRAFT_PAGE_CONTENT.hero.subtitle}
        media={CRAFT_PAGE_CONTENT.hero.media}
        note="Illustrative concept photography shown throughout while original boutique visuals are curated."
      />

      <section ref={introRef} className="editorial-section bg-ivory text-charcoal">
        <div className="editorial-container grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow={CRAFT_PAGE_CONTENT.intro.eyebrow}
              heading={CRAFT_PAGE_CONTENT.intro.heading}
            />
          </div>
          <div className="flex flex-col justify-end lg:col-span-6">
            <p
              data-reveal
              className="max-w-[50ch] text-[1.06rem] leading-[1.78] text-charcoal/80"
            >
              {CRAFT_PAGE_CONTENT.intro.body}
            </p>
            <p
              data-reveal
              className="mt-7 border-l border-gold pl-5 font-display text-[1.06rem] italic leading-[1.6] text-charcoal/60"
            >
              {CRAFT_PAGE_CONTENT.intro.note}
            </p>
          </div>
        </div>
      </section>

      {embroidery && <EmbroideryChapter chapter={embroidery} />}
      {tailoring && <TailoringChapter chapter={tailoring} />}

      {/* Macro detail photography plates */}
      <section ref={detailsRef} className="editorial-section bg-ivory text-charcoal">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={CRAFT_PAGE_CONTENT.detailsStrip.eyebrow}
            heading={CRAFT_PAGE_CONTENT.detailsStrip.heading}
            summary={CRAFT_PAGE_CONTENT.detailsStrip.caption}
          />

          <div className="mt-14 grid gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-7">
              <EditorialMedia
                asset={CRAFT_PAGE_CONTENT.detailsStrip.plates[0].media}
                aspectClass="aspect-[4/3]"
                scrollScale
                showCaption={false}
              />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-beige pt-3">
                <p className="editorial-eyebrow text-burgundy">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[0].label}
                </p>
                <p className="text-[0.84rem] text-charcoal/62">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[0].caption}
                </p>
              </div>
            </div>
            <div className="md:col-span-5 md:mt-16">
              <EditorialMedia
                asset={CRAFT_PAGE_CONTENT.detailsStrip.plates[1].media}
                aspectClass="aspect-[4/3]"
                scrollScale
                showCaption={false}
              />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-beige pt-3">
                <p className="editorial-eyebrow text-burgundy">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[1].label}
                </p>
                <p className="text-[0.84rem] text-charcoal/62">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[1].caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image-led editorial sequence */}
      <section ref={storyRef} className="editorial-section bg-charcoal text-ivory">
        <div className="editorial-container">
          <p data-reveal className="editorial-eyebrow text-gold">
            {CRAFT_PAGE_CONTENT.storyBand.eyebrow}
          </p>
          <blockquote
            data-reveal
            className="mt-6 max-w-[18ch] font-display text-[clamp(2.4rem,5vw,4.5rem)] font-light italic leading-[1.06] text-ivory"
          >
            &ldquo;{CRAFT_PAGE_CONTENT.storyBand.quote}&rdquo;
          </blockquote>
          <p
            data-reveal
            className="mt-4 max-w-[54ch] font-sans text-[0.7rem] tracking-[0.16em] uppercase text-ivory/52"
          >
            {CRAFT_PAGE_CONTENT.storyBand.caption}
          </p>

          <div className="mt-14 grid gap-10 border-t border-ivory/15 pt-12 md:grid-cols-3">
            {CRAFT_PAGE_CONTENT.storyBand.sequence.map((item) => (
              <div key={item.step} data-reveal>
                <span className="font-display text-2xl italic text-gold">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-[1.8rem] font-normal text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.7] text-ivory/72">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCtaSection />
    </>
  );
}

export default CraftPage;
