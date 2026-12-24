/**
 * Shared Motion for React presets for interface interactions
 * (mobile drawer, gallery filtering, lightbox navigation, page transitions).
 * Scroll storytelling is handled separately via GSAP ScrollTrigger.
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export const TRANSITION_EDITORIAL = {
  duration: 0.5,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_QUICK = {
  duration: 0.28,
  ease: EASE_EDITORIAL,
};

export const filterUnderlineTransition = {
  type: 'spring',
  stiffness: 420,
  damping: 36,
};

export const pageTransitionVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.22, ease: EASE_EDITORIAL },
  },
};

export const drawerBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};

export const drawerPanelVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: EASE_EDITORIAL,
      when: 'beforeChildren',
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.22, ease: EASE_EDITORIAL },
  },
};

export const drawerItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    y: 6,
    transition: { duration: 0.14, ease: EASE_EDITORIAL },
  },
};

export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};

export const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.985, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.42, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, scale: 0.99, y: 10, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};

export const lightboxSlideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 32 : -32,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.38, ease: EASE_EDITORIAL },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -32 : 32,
    transition: { duration: 0.22, ease: EASE_EDITORIAL },
  }),
};

export const galleryCardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.22, ease: EASE_EDITORIAL },
  },
};
