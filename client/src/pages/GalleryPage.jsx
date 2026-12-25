import { useCallback, useMemo, useRef, useState } from 'react';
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
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
  'md:col-span-6 lg:col-span-4',
];

export function GalleryPage() {
  useDocumentTitle(
    "Design Gallery — Anu's Designers | Salem",
    "Browse real hand embroidery and ladies tailoring photos from Anu's Designers in Salem, Tamil Nadu."
  );
  const [activeCategoryId, setActiveCategoryId] = useState('all');
  const [lightboxState, setLightboxState] = useState({ index: null, direction: 1 });
  const tabRefs = useRef([]);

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

  const handleTabKeyDown = (event, currentIndex) => {
    const lastIndex = GALLERY_CATEGORIES.length - 1;
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const nextCategory = GALLERY_CATEGORIES[nextIndex];
    handleCategoryChange(nextCategory.id);
    tabRefs.current[nextIndex]?.focus();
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

      {/* Category Filter Bar & Neutral Portfolio Grid */}
      <section className="editorial-section-tight bg-ivory text-ink">
        <div className="editorial-container">
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 border-b border-border pb-4"
          >
            {GALLERY_CATEGORIES.map((category, idx) => {
              const isSelected = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`gallery-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="gallery-tabpanel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleCategoryChange(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, idx)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 py-2 font-display text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors ${
                    isSelected
                      ? 'text-peacock'
                      : 'text-ink-secondary hover:text-peacock'
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-peacock"
                    />
                  )}
                  <span>{category.label}</span>
                  {!category.published && (
                    <span className="type-editorial-accent text-[1rem] normal-case tracking-normal text-wine">
                      (soon)
                    </span>
                  )}
                  {isSelected && (
                    <motion.span
                      layoutId="gallery-filter-underline"
                      transition={filterUnderlineTransition}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-peacock"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Filtered Content */}
          <div
            id="gallery-tabpanel"
            role="tabpanel"
            aria-labelledby={`gallery-tab-${activeCategory.id}`}
          >
          <AnimatePresence mode="wait">
            {!activeCategory.published ? (
              <motion.div
                key={`pending-${activeCategory.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="my-16 flex flex-col items-start gap-6 border border-border bg-sage px-7 py-14 sm:my-20 sm:px-12 sm:py-20"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center border border-gold bg-white text-wine">
                  <ImageOff className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <p className="editorial-eyebrow text-wine">
                  Category Not Open Yet
                </p>
                <h2 className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.08] text-ink">
                  {activeCategory.pendingTitle}
                </h2>
                <p className="max-w-[54ch] text-[1rem] leading-[1.75] text-ink-secondary">
                  {activeCategory.pendingDescription}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('all')}
                    className="btn-editorial-secondary"
                  >
                    See All Work
                  </button>
                  <Link
                    to="/enquire?service=general"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-peacock hover:text-peacock-deep"
                  >
                    <span>Ask a Question</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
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
                            className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center bg-peacock-deep/88 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            <Expand className="h-4 w-4" strokeWidth={1.6} />
                          </span>
                        </button>

                        <div className="mt-4 border-t border-border pt-3.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => setLightboxState({ index: idx, direction: 1 })}
                              className="text-left font-display text-[1.35rem] font-semibold leading-[1.24] tracking-[-0.015em] text-ink transition-colors hover:text-peacock"
                            >
                              {item.title}
                            </button>
                            <span className="shrink-0 whitespace-nowrap font-display text-[0.75rem] font-semibold tracking-[0.08em] uppercase text-wine">
                              {item.id}
                            </span>
                          </div>

                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                            <span className="type-caption text-ink-secondary">
                              {item.categoryLabel}
                            </span>
                            <Link
                              to={`/enquire?ref=${encodeURIComponent(item.id)}&service=${encodeURIComponent(item.serviceKey)}`}
                              className="inline-flex min-h-[44px] items-center gap-1 font-display text-[0.75rem] font-semibold tracking-[0.08em] uppercase text-peacock transition-colors hover:text-peacock-deep"
                            >
                              <span>Ask About This</span>
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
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
