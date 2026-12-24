import { useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Expand } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { SectionHeader } from '../common/SectionHeader.jsx';
import { EditorialMedia } from '../common/EditorialMedia.jsx';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { GalleryLightbox } from '../common/GalleryLightbox.jsx';
import { GALLERY_HOME_CONTENT, GALLERY_ITEMS } from '../../data/siteContent.js';

export function GalleryPreviewSection() {
  const sectionRef = useRef(null);
  const [lightboxState, setLightboxState] = useState({ index: null, direction: 1 });
  useScrollReveal(sectionRef);

  const featuredItems = useMemo(
    () =>
      GALLERY_HOME_CONTENT.featuredIds
        .map((id) => GALLERY_ITEMS.find((item) => item.id === id))
        .filter(Boolean),
    []
  );

  const handleClose = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const handleNavigate = useCallback(
    (step) => {
      setLightboxState((prev) => {
        if (prev.index === null) {
          return prev;
        }
        const nextIndex = (prev.index + step + featuredItems.length) % featuredItems.length;
        return { index: nextIndex, direction: step };
      });
    },
    [featuredItems.length]
  );

  const [plateOne, plateTwo, plateThree] = featuredItems;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-sage text-ink"
    >
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow={GALLERY_HOME_CONTENT.eyebrow}
              heading={GALLERY_HOME_CONTENT.heading}
              summary={GALLERY_HOME_CONTENT.summary}
            />
          </div>
          <div data-reveal className="lg:col-span-4 lg:flex lg:justify-end">
            <HairlineLink to={GALLERY_HOME_CONTENT.cta.to} tone="peacock">
              {GALLERY_HOME_CONTENT.cta.label}
            </HairlineLink>
          </div>
        </div>

        {/* Asymmetric editorial grid on neutral sage surface */}
        <div className="mt-16 grid gap-12 md:grid-cols-12 md:items-start lg:mt-20 lg:gap-10">
          {plateOne && (
            <div className="md:col-span-5">
              <FeaturedGalleryPlate
                item={plateOne}
                aspectClass="aspect-square"
                onOpen={() => setLightboxState({ index: 0, direction: 1 })}
              />
            </div>
          )}

          {plateTwo && (
            <div className="md:col-span-4 md:mt-14">
              <FeaturedGalleryPlate
                item={plateTwo}
                aspectClass="aspect-[3/4]"
                onOpen={() => setLightboxState({ index: 1, direction: 1 })}
              />
            </div>
          )}

          {plateThree && (
            <div className="md:col-span-3 md:mt-6">
              <FeaturedGalleryPlate
                item={plateThree}
                aspectClass="aspect-square"
                onOpen={() => setLightboxState({ index: 2, direction: 1 })}
              />
            </div>
          )}
        </div>
      </div>

      <GalleryLightbox
        items={featuredItems}
        activeIndex={lightboxState.index}
        direction={lightboxState.direction}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </section>
  );
}

function FeaturedGalleryPlate({ item, aspectClass, onOpen }) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full text-left focus-visible:outline-offset-6"
        aria-label={`Inspect ${item.title} (${item.id})`}
      >
        <EditorialMedia
          asset={item.media}
          aspectClass={aspectClass}
          showCaption={false}
        />
        <span
          aria-hidden="true"
          className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center bg-peacock-deep/88 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
        </span>
      </button>

      <div className="mt-4 border-t border-border pt-3.5">
        <div className="flex items-baseline justify-between gap-4">
          <button
            type="button"
            onClick={onOpen}
            className="text-left font-display text-[1.25rem] font-semibold leading-[1.26] tracking-[-0.015em] text-ink transition-colors hover:text-peacock"
          >
            {item.title}
          </button>
          <span className="shrink-0 whitespace-nowrap font-display text-[0.75rem] font-semibold tracking-[0.08em] uppercase text-wine">
            {item.id}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <span className="type-caption text-ink-secondary">
            {item.categoryLabel}
          </span>

          <Link
            to={`/enquire?ref=${encodeURIComponent(item.id)}&service=${encodeURIComponent(item.serviceKey)}`}
            className="inline-flex min-h-[32px] items-center gap-1 font-display text-[0.75rem] font-semibold tracking-[0.08em] uppercase text-peacock transition-colors hover:text-peacock-deep"
          >
            <span>Enquire</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
