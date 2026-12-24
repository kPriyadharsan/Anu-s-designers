import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Expand, X } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { SectionHeader } from '../common/SectionHeader.jsx';
import { EditorialMedia } from '../common/EditorialMedia.jsx';
import { HairlineLink } from '../common/HairlineLink.jsx';
import { GALLERY_PREVIEW_CONTENT } from '../../data/siteContent.js';
import { modalBackdropVariants, modalContentVariants } from '../../lib/motion.js';

export function GalleryPreviewSection() {
  const sectionRef = useRef(null);
  const [selectedPlate, setSelectedPlate] = useState(null);
  useScrollReveal(sectionRef);

  useEffect(() => {
    if (!selectedPlate) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedPlate(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPlate]);

  const [plateOne, plateTwo, plateThree] = GALLERY_PREVIEW_CONTENT.plates;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="editorial-section scroll-mt-[var(--nav-height)] bg-ivory text-charcoal"
    >
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow={GALLERY_PREVIEW_CONTENT.eyebrow}
              heading={GALLERY_PREVIEW_CONTENT.heading}
              summary={GALLERY_PREVIEW_CONTENT.summary}
            />
          </div>
          <div data-reveal className="lg:col-span-4 lg:flex lg:justify-end">
            <HairlineLink to={GALLERY_PREVIEW_CONTENT.cta.to} tone="dark">
              {GALLERY_PREVIEW_CONTENT.cta.label}
            </HairlineLink>
          </div>
        </div>

        {/* Asymmetric museum-style editorial plate grid */}
        <div className="mt-16 grid gap-12 md:grid-cols-12 md:items-start lg:mt-20 lg:gap-10">
          <div className="md:col-span-5">
            <GalleryPlateButton
              plate={plateOne}
              aspectClass="aspect-[3/4]"
              placeholderTone="burgundy"
              onSelect={setSelectedPlate}
            />
          </div>

          <div className="md:col-span-4 md:mt-16">
            <GalleryPlateButton
              plate={plateTwo}
              aspectClass="aspect-[3/4]"
              placeholderTone="beige"
              onSelect={setSelectedPlate}
            />
          </div>

          <div className="md:col-span-3 md:mt-6">
            <GalleryPlateButton
              plate={plateThree}
              aspectClass="aspect-square"
              placeholderTone="charcoal"
              onSelect={setSelectedPlate}
            />
          </div>
        </div>
      </div>

      {/* Motion for React editorial plate lightbox */}
      <AnimatePresence>
        {selectedPlate && (
          <motion.div
            key="plate-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-plate-title"
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedPlate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/88 p-4 sm:p-8"
          >
            <motion.div
              variants={modalContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(event) => event.stopPropagation()}
              className="relative grid w-full max-w-5xl gap-8 bg-ivory p-6 text-charcoal sm:p-10 md:grid-cols-12 md:items-center"
            >
              <button
                type="button"
                onClick={() => setSelectedPlate(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory sm:top-6 sm:right-6"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <div className="md:col-span-7">
                <EditorialMedia
                  asset={selectedPlate.media}
                  aspectClass="aspect-[4/3]"
                  placeholderTone="beige"
                  placeholderLabel={selectedPlate.title}
                  placeholderSublabel={selectedPlate.discipline}
                  showCaption={false}
                  reveal={false}
                />
              </div>

              <div className="md:col-span-5 md:pr-6">
                <p className="editorial-eyebrow text-burgundy">
                  {selectedPlate.code} · Preview
                </p>
                <h3
                  id="lightbox-plate-title"
                  className="mt-4 font-display text-[2.2rem] leading-[1.1] text-charcoal"
                >
                  {selectedPlate.title}
                </h3>
                <p className="mt-2 font-sans text-[0.72rem] tracking-[0.18em] uppercase text-charcoal/54">
                  {selectedPlate.discipline}
                </p>
                <p className="mt-6 border-t border-beige pt-6 text-[0.95rem] leading-[1.7] text-charcoal/76">
                  {selectedPlate.note}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GalleryPlateButton({ plate, aspectClass, placeholderTone, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(plate)}
      className="group block w-full text-left focus-visible:outline-offset-8"
      aria-label={`Inspect ${plate.title}`}
    >
      <div className="relative">
        <EditorialMedia
          asset={plate.media}
          aspectClass={aspectClass}
          placeholderTone={placeholderTone}
          placeholderLabel={plate.title}
          placeholderSublabel={plate.discipline}
          showCaption={false}
        />
        <span
          aria-hidden="true"
          className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center bg-charcoal/75 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-charcoal/14 pt-3">
        <div>
          <p className="font-display text-[1.45rem] leading-[1.2] text-charcoal transition-colors group-hover:text-burgundy">
            {plate.title}
          </p>
          <p className="mt-1 font-sans text-[0.72rem] tracking-[0.14em] uppercase text-charcoal/54">
            {plate.discipline}
          </p>
        </div>
        <span className="shrink-0 font-sans text-[0.68rem] tracking-[0.18em] uppercase text-burgundy">
          {plate.code}
        </span>
      </div>
    </button>
  );
}
