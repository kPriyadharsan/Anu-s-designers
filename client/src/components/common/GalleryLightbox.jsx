import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EditorialMedia } from './EditorialMedia.jsx';
import {
  lightboxSlideVariants,
  modalBackdropVariants,
  modalContentVariants,
} from '../../lib/motion.js';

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

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (canNavigate && event.key === 'ArrowRight') {
        onNavigate(1);
        return;
      }

      if (canNavigate && event.key === 'ArrowLeft') {
        onNavigate(-1);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, canNavigate, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          key="gallery-lightbox-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-peacock-deep/92 p-4 sm:p-8"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            aria-describedby="gallery-lightbox-description"
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92svh] w-full max-w-6xl flex-col overflow-y-auto border border-border bg-white text-ink"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase">
                <span className="text-wine">{activeItem.id}</span>
                <span aria-hidden="true" className="text-border">
                  /
                </span>
                <span className="text-ink-secondary">{activeItem.categoryLabel}</span>
                {canNavigate && (
                  <span className="font-sans font-medium text-ink-secondary">
                    ({activeIndex + 1} of {items.length})
                  </span>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-peacock text-peacock transition-colors hover:bg-peacock hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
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
                      aspectClass={
                        activeItem.layoutSpan === 'tall'
                          ? 'aspect-[3/4] max-h-[68svh] mx-auto'
                          : 'aspect-square max-h-[68svh] mx-auto'
                      }
                      showCaption={false}
                      reveal={false}
                      priority
                    />
                  </div>

                  <div className="flex flex-col md:col-span-5">
                    <p className="editorial-eyebrow text-wine">
                      Photo Code · {activeItem.id}
                    </p>
                    <h2
                      id="gallery-lightbox-title"
                      className="type-subheading mt-4 text-[clamp(1.85rem,3vw,2.6rem)] text-ink"
                    >
                      {activeItem.title}
                    </h2>
                    <p className="type-caption mt-2 uppercase tracking-[0.08em] text-ink-secondary">
                      {activeItem.categoryLabel}
                      {activeItem.isConceptPlaceholder ? ' · Sample Visual' : ' · Real Work'}
                    </p>

                    <p
                      id="gallery-lightbox-description"
                      className="type-body mt-6 border-t border-border pt-6 text-ink-secondary"
                    >
                      {activeItem.note}
                    </p>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <Link
                        to={`/enquire?ref=${encodeURIComponent(activeItem.id)}&service=${encodeURIComponent(activeItem.serviceKey)}`}
                        onClick={onClose}
                        className="group btn-editorial-primary"
                      >
                        <span>Ask About This Design</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.6}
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
              <div className="flex items-center justify-between border-t border-border bg-ivory px-5 py-4 sm:px-8">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  className="inline-flex min-h-[44px] items-center gap-2 py-1 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-peacock transition-colors hover:text-peacock-deep"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="type-caption hidden text-ink-secondary sm:inline">
                  Use arrow keys, Tab, or Esc
                </span>

                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  className="inline-flex min-h-[44px] items-center gap-2 py-1 font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-peacock transition-colors hover:text-peacock-deep"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
