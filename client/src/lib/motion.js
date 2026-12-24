/**
 * Shared Motion for React presets for interface interactions
 * (mobile drawer, gallery plate lightbox, subtle state transitions).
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

export const drawerBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};

export const drawerPanelVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.24, ease: EASE_EDITORIAL } },
};

export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};

export const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.98, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.42, ease: EASE_EDITORIAL } },
  exit: { opacity: 0, scale: 0.99, y: 10, transition: { duration: 0.22, ease: EASE_EDITORIAL } },
};
