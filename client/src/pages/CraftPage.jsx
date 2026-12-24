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
      className="editorial-section scroll-mt-[var(--nav-height)] bg-sage text-ink"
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
              <span className="font-display text-[0.75rem] font-semibold tracking-[0.12em] text-wine">
                {chapter.number}
              </span>
              <span className="h-px w-8 shrink-0 bg-gold" aria-hidden="true" />
              <span className="editorial-eyebrow text-peacock">
                {chapter.eyebrow}
              </span>
            </div>

            <h2
              data-reveal
              className="type-section mt-5 max-w-[14ch] text-ink"
            >
              {chapter.title}
            </h2>
            <p
              data-reveal
              className="type-body-lg mt-[var(--gap-heading-body)] max-w-[48ch] text-ink-secondary"
            >
              {chapter.body}
            </p>
            <p
              data-reveal
              className="type-editorial-accent mt-5 border-l-2 border-gold pl-4 text-[1.18rem] leading-[1.52] text-ink-secondary"
            >
              {chapter.note}
            </p>
            <div data-reveal className="mt-[var(--gap-body-cta)]">
              <HairlineLink to={chapter.cta.to} tone="peacock">
                {chapter.cta.label}
              </HairlineLink>
            </div>
          </div>

          <div className="max-w-[20rem] self-start border border-border bg-white p-3.5 lg:self-end">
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
      className="editorial-section scroll-mt-[var(--nav-height)] bg-ivory text-ink"
    >
      <div className="editorial-container grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="order-2 flex flex-col gap-10 lg:order-1 lg:col-span-5 lg:pr-6">
          <div>
            <div data-reveal className="flex items-center gap-4">
              <span className="font-display text-[0.75rem] font-semibold tracking-[0.12em] text-wine">
                {chapter.number}
              </span>
              <span className="h-px w-8 shrink-0 bg-gold" aria-hidden="true" />
              <span className="editorial-eyebrow text-peacock">
                {chapter.eyebrow}
              </span>
            </div>

            <h2
              data-reveal
              className="type-section mt-5 max-w-[14ch] text-ink"
            >
              {chapter.title}
            </h2>
            <p
              data-reveal
              className="type-body-lg mt-[var(--gap-heading-body)] max-w-[46ch] text-ink-secondary"
            >
              {chapter.body}
            </p>
            <p
              data-reveal
              className="type-editorial-accent mt-5 border-l-2 border-gold pl-4 text-[1.18rem] leading-[1.52] text-ink-secondary"
            >
              {chapter.note}
            </p>
            <div data-reveal className="mt-[var(--gap-body-cta)]">
              <HairlineLink to={chapter.cta.to} tone="peacock">
                {chapter.cta.label}
              </HairlineLink>
            </div>
          </div>

          <div className="max-w-[18rem] border border-border bg-white p-3.5">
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
            aspectClass="aspect-square"
            parallax
            parallaxDistance={20}
          />
        </div>
      </div>
    </section>
  );
}

export function CraftPage() {
  useDocumentTitle(
    "Our Craft — Anu's Designers | Salem",
    "See how Anu's Designers approaches hand embroidery works and ladies tailoring in Salem, Tamil Nadu."
  );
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
        note="Real embroidery and tailoring photos supplied for Anu's Designers."
      />

      <section ref={introRef} className="editorial-section bg-ivory text-ink">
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
              className="type-body-lg max-w-[50ch] text-ink-secondary"
            >
              {CRAFT_PAGE_CONTENT.intro.body}
            </p>
            <p
              data-reveal
              className="type-editorial-accent mt-6 border-l-2 border-wine/65 pl-5 text-[1.22rem] leading-[1.52] text-ink-secondary"
            >
              {CRAFT_PAGE_CONTENT.intro.note}
            </p>
          </div>
        </div>
      </section>

      {embroidery && <EmbroideryChapter chapter={embroidery} />}
      {tailoring && <TailoringChapter chapter={tailoring} />}

      {/* Macro detail photography plates on calm sage ground */}
      <section ref={detailsRef} className="editorial-section bg-sage text-ink">
        <div className="editorial-container">
          <SectionHeader
            eyebrow={CRAFT_PAGE_CONTENT.detailsStrip.eyebrow}
            heading={CRAFT_PAGE_CONTENT.detailsStrip.heading}
            summary={CRAFT_PAGE_CONTENT.detailsStrip.caption}
          />

          <div className="mt-14 grid gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <EditorialMedia
                asset={CRAFT_PAGE_CONTENT.detailsStrip.plates[0].media}
                aspectClass="aspect-square"
                scrollScale
                showCaption={false}
              />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-3">
                <p className="editorial-eyebrow text-wine">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[0].label}
                </p>
                <p className="type-caption text-ink-secondary">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[0].caption}
                </p>
              </div>
            </div>
            <div className="md:col-span-6 md:mt-16">
              <EditorialMedia
                asset={CRAFT_PAGE_CONTENT.detailsStrip.plates[1].media}
                aspectClass="aspect-[3/4]"
                scrollScale
                showCaption={false}
              />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-border pt-3">
                <p className="editorial-eyebrow text-wine">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[1].label}
                </p>
                <p className="type-caption text-ink-secondary">
                  {CRAFT_PAGE_CONTENT.detailsStrip.plates[1].caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light, gallery-clean editorial sequence */}
      <section ref={storyRef} className="editorial-section border-t border-border bg-white text-ink">
        <div className="editorial-container">
          <p data-reveal className="editorial-eyebrow text-peacock">
            {CRAFT_PAGE_CONTENT.storyBand.eyebrow}
          </p>
          <blockquote
            data-reveal
            className="type-editorial-accent mt-5 max-w-[18ch] text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-[1.06] text-ink"
          >
            &ldquo;{CRAFT_PAGE_CONTENT.storyBand.quote}&rdquo;
          </blockquote>
          <p
            data-reveal
            className="type-caption mt-4 max-w-[54ch] text-ink-secondary"
          >
            {CRAFT_PAGE_CONTENT.storyBand.caption}
          </p>

          <div className="mt-14 grid gap-10 border-t border-border pt-12 md:grid-cols-3">
            {CRAFT_PAGE_CONTENT.storyBand.sequence.map((item) => (
              <div key={item.step} data-reveal>
                <span className="type-editorial-accent text-[1.9rem] leading-none text-wine">
                  {item.step}
                </span>
                <h3 className="type-subheading mt-3 text-peacock">
                  {item.title}
                </h3>
                <p className="type-body mt-3 text-ink-secondary">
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
