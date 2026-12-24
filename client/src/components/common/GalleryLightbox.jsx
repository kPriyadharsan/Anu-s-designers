import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EditorialMedia } from './EditorialMedia.jsx';
import {
  lightboxSlideVariants,
  modalBackdropVariants,
  modalContentVariants,
} from '../../lib/motion.js';

/**
 * Full-screen accessible lightbox with keyboard navigation (Escape, ArrowLeft, ArrowRight),
 * previous/next controls, smooth direction-aware slide transitions, and design enquiry action.
 */
export function GalleryLightbox({
  items,
  activeIndex,
  direction = 1,
  onClose,
  onNavigate,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;
  const canNavigate = items.length > 1;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (canNavigate && event.key === 'ArrowRight') {
        onNavigate(1);
      } else if (canNavigate && event.key === 'ArrowLeft') {
        onNavigate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, canNavigate, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          key="gallery-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/92 p-4 sm:p-8"
        >
          <motion.div
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-6xl flex-col overflow-y-auto bg-ivory text-charcoal"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-beige px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3 text-[0.7rem] tracking-[0.2em] uppercase">
                <span className="font-medium text-burgundy">{activeItem.id}</span>
                <span aria-hidden="true" className="text-charcoal/25">
                  /
                </span>
                <span className="text-charcoal/60">{activeItem.categoryLabel}</span>
                {canNavigate && (
                  <span className="text-charcoal/45">
                    ({activeIndex + 1} of {items.length})
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Slide area */}
            <div className="relative p-5 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeItem.id}
                  custom={direction}
                  variants={lightboxSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="grid gap-8 md:grid-cols-12 md:items-center lg:gap-12"
                >
                  <div className="md:col-span-7">
                    <EditorialMedia
                      asset={activeItem.media}
                      aspectClass="aspect-[4/3]"
                      showCaption={false}
                      reveal={false}
                      priority
                    />
                  </div>

                  <div className="flex flex-col md:col-span-5">
                    <p className="editorial-eyebrow text-burgundy">
                      Ref · {activeItem.id}
                    </p>
                    <h2
                      id="gallery-lightbox-title"
                      className="mt-4 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.08] text-charcoal"
                    >
                      {activeItem.title}
                    </h2>
                    <p className="mt-2 font-sans text-[0.7rem] tracking-[0.18em] uppercase text-charcoal/54">
                      {activeItem.categoryLabel}
                      {activeItem.isConceptPlaceholder ? ' · Temporary Concept Visual' : ''}
                    </p>

                    <p className="mt-6 border-t border-beige pt-6 text-[0.95rem] leading-[1.72] text-charcoal/76">
                      {activeItem.note}
                    </p>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <Link
                        to={`/enquire?ref=${encodeURIComponent(activeItem.id)}&service=${encodeURIComponent(activeItem.serviceKey)}`}
                        onClick={onClose}
                        className="group inline-flex items-center justify-center gap-3 border border-charcoal bg-charcoal px-6 py-3.5 font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-ivory transition-colors hover:border-burgundy hover:bg-burgundy"
                      >
                        <span>Enquire About This Design</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.4}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom navigation controls */}
            {canNavigate && (
              <div className="flex items-center justify-between border-t border-beige px-5 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  className="inline-flex items-center gap-2 py-1 font-sans text-[0.72rem] font-medium tracking-[0.18em] uppercase text-charcoal/76 transition-colors hover:text-burgundy"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="hidden font-sans text-[0.66rem] tracking-[0.18em] uppercase text-charcoal/45 sm:inline">
                  Use arrow keys or Esc
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="inline-flex items-center gap-2 py-1 font-sans text-[0.72rem] font-medium tracking-[0.18em] uppercase text-charcoal/76 transition-colors hover:text-burgundy"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
