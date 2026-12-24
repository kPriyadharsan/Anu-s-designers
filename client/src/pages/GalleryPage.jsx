import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Expand, ImageOff } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { PageHero } from '../components/common/PageHero.jsx';
import { EditorialMedia } from '../components/common/EditorialMedia.jsx';
import { GalleryLightbox } from '../components/common/GalleryLightbox.jsx';
import { EnquiryCtaSection } from '../components/sections/EnquiryCtaSection.jsx';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_PAGE_CONTENT,
} from '../data/siteContent.js';
import {
  EASE_EDITORIAL,
  filterUnderlineTransition,
  galleryCardVariants,
} from '../lib/motion.js';

const ASPECT_BY_SPAN = {
  tall: 'aspect-[3/4]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
};

const COL_SPAN_CLASSES = [
  'md:col-span-5',
  'md:col-span-7',
  'md:col-span-7',
  'md:col-span-5',
  'md:col-span-6',
  'md:col-span-6',
];

export function GalleryPage() {
  useDocumentTitle("Design Gallery — Anu's Designers | Salem");
  const [activeCategoryId, setActiveCategoryId] = useState('all');
  const [lightboxState, setLightboxState] = useState({ index: null, direction: 1 });

  const activeCategory = useMemo(
    () =>
      GALLERY_CATEGORIES.find((category) => category.id === activeCategoryId) ||
      GALLERY_CATEGORIES[0],
    [activeCategoryId]
  );

  const visibleItems = useMemo(() => {
    if (!activeCategory.published) {
      return [];
    }
    if (activeCategory.id === 'all') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory.id);
  }, [activeCategory]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategoryId(categoryId);
    setLightboxState({ index: null, direction: 1 });
  };

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const handleNavigateLightbox = useCallback(
    (step) => {
      setLightboxState((prev) => {
        if (prev.index === null || visibleItems.length === 0) {
          return prev;
        }
        const nextIndex = (prev.index + step + visibleItems.length) % visibleItems.length;
        return { index: nextIndex, direction: step };
      });
    },
    [visibleItems.length]
  );

  return (
    <>
      <PageHero
        eyebrow={GALLERY_PAGE_CONTENT.hero.eyebrow}
        title={GALLERY_PAGE_CONTENT.hero.title}
        subtitle={GALLERY_PAGE_CONTENT.hero.subtitle}
        note={GALLERY_PAGE_CONTENT.disclosure}
      />

      {/* Category Filter Bar */}
      <section className="editorial-section-tight bg-ivory text-charcoal">
        <div className="editorial-container">
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-x-7 gap-y-4 border-b border-beige pb-5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`relative py-2 font-sans text-[0.72rem] font-medium tracking-[0.18em] uppercase transition-colors ${
                    isSelected
                      ? 'text-burgundy'
                      : category.published
                        ? 'text-charcoal/64 hover:text-charcoal'
                        : 'text-charcoal/44 hover:text-charcoal/70'
                  }`}
                >
                  <span>{category.label}</span>
                  {!category.published && (
                    <span className="ml-1.5 font-display text-[0.78rem] italic normal-case tracking-normal text-burgundy/75">
                      (soon)
                    </span>
                  )}
                  {isSelected && (
                    <motion.span
                      layoutId="gallery-filter-underline"
                      transition={filterUnderlineTransition}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-burgundy"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Filtered Content */}
          <AnimatePresence mode="wait">
            {!activeCategory.published ? (
              <motion.div
                key={`pending-${activeCategory.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="my-16 flex flex-col items-start gap-6 border border-beige bg-beige/22 px-7 py-14 sm:my-20 sm:px-12 sm:py-20"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center border border-gold/60 text-burgundy">
                  <ImageOff className="h-5 w-5" strokeWidth={1.3} aria-hidden="true" />
                </span>
                <p className="editorial-eyebrow text-burgundy">
                  Unpublished Category · Owner Photography Required
                </p>
                <h2 className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3.4rem)] font-normal leading-[1.08] text-charcoal">
                  {activeCategory.pendingTitle}
                </h2>
                <p className="max-w-[54ch] text-[1rem] leading-[1.75] text-charcoal/74">
                  {activeCategory.pendingDescription}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className="border border-charcoal px-6 py-3 font-sans text-[0.72rem] font-medium tracking-[0.18em] uppercase text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                  >
                    View Available Plates
                  </button>
                  <Link
                    to="/enquire?service=general"
                    className="inline-flex items-center gap-1.5 font-sans text-[0.72rem] font-medium tracking-[0.18em] uppercase text-burgundy hover:text-charcoal"
                  >
                    <span>General Enquiry</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`grid-${activeCategory.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-12 md:items-start lg:gap-x-10"
              >
                <AnimatePresence mode="popLayout">
                  {visibleItems.map((item, idx) => {
                    const spanClass =
                      activeCategory.id === 'all'
                        ? COL_SPAN_CLASSES[idx % COL_SPAN_CLASSES.length]
                        : 'md:col-span-6 lg:col-span-4';

                    return (
                      <motion.article
                        key={item.id}
                        layout
                        variants={galleryCardVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className={`group flex flex-col ${spanClass}`}
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxState({ index: idx, direction: 1 })}
                          aria-label={`Open ${item.title} (${item.id}) in full-screen lightbox`}
                          className="relative block w-full text-left focus-visible:outline-offset-6"
                        >
                          <EditorialMedia
                            asset={item.media}
                            aspectClass={
                              activeCategory.id === 'all'
                                ? ASPECT_BY_SPAN[item.layoutSpan] || 'aspect-[4/3]'
                                : 'aspect-[4/5]'
                            }
                            showCaption={false}
                            reveal={false}
                          />
                          <span
                            aria-hidden="true"
                            className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center bg-charcoal/82 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            <Expand className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                        </button>

                        <div className="mt-4 border-t border-charcoal/14 pt-3.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => setLightboxState({ index: idx, direction: 1 })}
                              className="text-left font-display text-[1.6rem] leading-[1.16] text-charcoal transition-colors hover:text-burgundy"
                            >
                              {item.title}
                            </button>
                            <span className="shrink-0 font-sans text-[0.68rem] font-medium tracking-[0.18em] uppercase text-burgundy">
                              {item.id}
                            </span>
                          </div>

                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                            <span className="font-sans text-[0.66rem] tracking-[0.16em] uppercase text-charcoal/54">
                              {item.categoryLabel} · Concept Study
                            </span>
                            <Link
                              to={`/enquire?ref=${encodeURIComponent(item.id)}&service=${encodeURIComponent(item.serviceKey)}`}
                              className="inline-flex items-center gap-1 font-sans text-[0.68rem] font-medium tracking-[0.16em] uppercase text-charcoal/80 transition-colors hover:text-burgundy"
                            >
                              <span>Enquire · {item.id}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxState.index}
        direction={lightboxState.direction}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />

      <EnquiryCtaSection />
    </>
  );
}

export default GalleryPage;
