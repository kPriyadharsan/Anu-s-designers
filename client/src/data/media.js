/**
 * Centralized media registry for Anu's Designers.
 *
 * IMPORTANT: All assets listed below are temporary editorial placeholders
 * for the M01 foundation.
 * - `heroAtelier` uses a temporary generated concept visual stored at
 *   `client/public/images/hero-atelier.jpg`.
 * - Secondary craft and gallery plates currently set `src: null` so
 *   `EditorialMedia` renders refined architectural placeholder frames
 *   with zero 404 requests until verified photography is dropped into
 *   `client/public/images/` and linked below.
 */

export const MEDIA_ASSETS = {
  heroAtelier: {
    src: '/images/hero-atelier.jpg',
    alt: 'Burgundy silk draped across dark stone revealing antique champagne gold zari hand-embroidery detail',
    caption: 'Temporary editorial concept visual — boutique photography pending.',
    isPlaceholder: true,
    aspect: '16 / 9',
  },
  craftZariMacro: {
    src: null,
    expectedPath: '/images/craft-zari-macro.jpg',
    alt: 'Placeholder frame reserved for hand embroidery close-up photography',
    caption: 'Hand Embroidery Study — real studio photography pending.',
    isPlaceholder: true,
    aspect: '3 / 4',
  },
  craftTailoring: {
    src: null,
    expectedPath: '/images/craft-tailoring.jpg',
    alt: 'Placeholder frame reserved for bespoke ladies tailoring photography',
    caption: 'Tailoring Discipline Study — real studio photography pending.',
    isPlaceholder: true,
    aspect: '3 / 4',
  },
  gallerySilkDrape: {
    src: null,
    expectedPath: '/images/gallery-silk-drape.jpg',
    alt: 'Placeholder frame reserved for silk textile drape photography',
    caption: 'Textile Drape Plate — real studio photography pending.',
    isPlaceholder: true,
    aspect: '3 / 4',
  },
  galleryEmbroideryHoop: {
    src: null,
    expectedPath: '/images/gallery-embroidery-hoop.jpg',
    alt: 'Placeholder frame reserved for embroidery hoop and workshop photography',
    caption: 'Embroidery Frame Plate — real studio photography pending.',
    isPlaceholder: true,
    aspect: '1 / 1',
  },
};
