# Visual Asset Inventory & Replacement Guide

This document tracks every image stored in `client/public/images/` for the **Anu's Designers** M02.1 visual concept presentation.

> **Image Integrity Disclosure:** None of the imagery below depicts completed customer garments, actual boutique interiors, or verified client commissions of Anu's Designers. All files are locally stored **illustrative concept visuals** and macro detail studies derived from those concept masters. They are presented strictly with unobtrusive visual-concept disclosures and are structured for effortless drop-in replacement once authentic boutique photography is supplied by the owner.

---

## Local Asset Inventory (`client/public/images/`)

| File | Source / Provenance | Purpose | Status |
| --- | --- | --- | --- |
| `hero-atelier.jpg` | AI-generated concept visual (`gemini-nano-banana-3`) | Homepage full-bleed hero backdrop | Illustrative Concept — Replace with owner hero shot |
| `craft-zari-macro.jpg` | AI-generated concept visual (`gemini-nano-banana-3`) | Hand Embroidery editorial feature portrait (Home & Craft) | Illustrative Concept — Replace with real embroidery macro |
| `craft-tailoring.jpg` | AI-generated concept visual (`gemini-nano-banana-3`) | Ladies Tailoring editorial feature portrait (Home & Craft) | Illustrative Concept — Replace with real tailoring studio photo |
| `detail-zari-border.jpg` | Art-directed macro crop from `hero-atelier.jpg` (`1040×780`) | Home Featured Services I, Craft Detail Study I & Services I | Derived Concept Study — Replace with real border close-up |
| `detail-burgundy-silk.jpg` | Art-directed macro crop from `hero-atelier.jpg` (`960×720`) | Craft page hero backdrop & Gallery plate `AD-HE-03` | Derived Concept Study — Replace with real silk drape photo |
| `detail-zari-medallion.jpg` | Art-directed macro crop from `craft-zari-macro.jpg` (`900×1200`) | Home Gallery Plate 1 & Gallery plate `AD-HE-01` | Derived Concept Study — Replace with real motif close-up |
| `detail-pearl-needle.jpg` | Art-directed macro crop from `craft-zari-macro.jpg` (`960×960`) | Home Gallery Plate 3 & Gallery plate `AD-HE-02` | Derived Concept Study — Replace with real needlework close-up |
| `detail-silk-tape.jpg` | Art-directed macro crop from `craft-tailoring.jpg` (`1040×780`) | Home Featured Services II, Craft Detail Study II & Gallery `AD-LT-02` | Derived Concept Study — Replace with real tailoring detail photo |
| `detail-shears-chalk.jpg` | Art-directed macro crop from `craft-tailoring.jpg` (`960×960`) | Home Gallery Plate 2, Services II & Gallery plate `AD-LT-03` | Derived Concept Study — Replace with real finished garment/worktable photo |

---

## Replacement Workflow

1. Save verified, high-resolution photographs supplied by Anu's Designers into `client/public/images/` (recommended: progressive JPEG or WebP, width `1200–1920px` for hero/wide plates and `900–1200px` for portrait/square plates).
2. Update the matching `src`, `alt`, `caption`, and set `isPlaceholder: false` in [`client/src/data/media.js`](client/src/data/media.js).
3. Update `isConceptPlaceholder: false` on corresponding entries in [`client/src/data/siteContent.js`](client/src/data/siteContent.js).
4. Once authentic **Bridal Designs** and **Custom Designs** photos are received, set `published: true` on those categories in `GALLERY_CATEGORIES` inside `client/src/data/siteContent.js` and add matching gallery items.
