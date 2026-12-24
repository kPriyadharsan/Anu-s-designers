import { MEDIA_ASSETS } from './media.js';

/**
 * Editorial content foundation for Anu's Designers (M01).
 *
 * Strictly grounded in confirmed business metadata:
 * - Business: Anu's Designers
 * - Category: Ladies Tailoring & Hand Embroidery Works
 * - Location: Salem, Tamil Nadu, India
 *
 * Unverified owner details (story, service catalogue, prices, phone, address,
 * operating hours, awards, testimonials) are explicitly marked as placeholders.
 */

export const SITE_META = {
  businessName: "Anu's Designers",
  monogram: 'A',
  category: 'Ladies Tailoring & Hand Embroidery Works',
  locationShort: 'Salem, Tamil Nadu',
  locationFull: 'Salem, Tamil Nadu, India',
  milestoneNote: 'M01 Editorial Foundation — Owner content & photography pending',
};

export const HERO_CONTENT = {
  eyebrow: 'Salem · Tamil Nadu · India',
  titleLineOne: "Anu's",
  titleLineTwo: 'Designers',
  subtitle: 'Ladies Tailoring & Hand Embroidery Works',
  supportingLine:
    'A quiet, digital atelier shaped around proportion, handwork, and measured craft.',
  primaryCta: { label: 'Explore the Atelier', to: '/#introduction' },
  secondaryCta: { label: 'Enquire', to: '/enquire' },
  media: MEDIA_ASSETS.heroAtelier,
};

export const BRAND_INTRO_CONTENT = {
  eyebrow: '01 · Introduction',
  heading: 'Crafted with restraint, tailored for presence.',
  lead: "Anu's Designers brings together ladies tailoring and hand embroidery works in Salem, Tamil Nadu — framed here in an understated editorial space designed to let real craftsmanship speak first.",
  placeholderNotice:
    '[Owner Brand Story Placeholder] — Founding narrative, atelier philosophy, and verified studio background will replace this note once provided by the owner.',
  details: [
    {
      label: 'Discipline',
      value: 'Ladies Tailoring & Hand Embroidery Works',
    },
    {
      label: 'Location',
      value: 'Salem, Tamil Nadu, India',
    },
    {
      label: 'Consultation Note',
      value: '[Placeholder — Appointment & walk-in details pending owner confirmation]',
    },
  ],
};

export const CRAFTSMANSHIP_CONTENT = {
  eyebrow: '02 · Featured Craftsmanship',
  heading: 'Two quiet pillars of the work.',
  summary:
    'Focused editorial previews representing the core disciplines confirmed for Anu’s Designers. Temporary studio visuals stand in until original boutique photography is added.',
  items: [
    {
      id: 'hand-embroidery',
      index: 'I',
      label: 'Hand Embroidery Works',
      title: 'Fine needlework & surface ornament.',
      description:
        'A visual space reserved to showcase authentic hand embroidery motifs, stitch density, thread selection, and finishing standards created by the atelier.',
      placeholderNote: '[Placeholder — Specific embroidery styles to be confirmed by the owner]',
      media: MEDIA_ASSETS.craftZariMacro,
      cta: { label: 'Craft Overview', to: '/craft' },
    },
    {
      id: 'ladies-tailoring',
      index: 'II',
      label: 'Ladies Tailoring',
      title: 'Measured silhouette & clean structure.',
      description:
        'An editorial frame dedicated to garment balance, finishing details, lining precision, and custom fit once owner-supplied tailoring photography is provided.',
      placeholderNote: '[Placeholder — Tailoring specializations to be confirmed by the owner]',
      media: MEDIA_ASSETS.craftTailoring,
      cta: { label: 'Explore Services', to: '/services' },
    },
  ],
};

export const SERVICES_PREVIEW_CONTENT = {
  eyebrow: '03 · Services Preview',
  heading: 'Selected disciplines.',
  summary:
    'No prices, timelines, or unverified offerings are listed here. Only confirmed disciplines are named alongside clearly marked slots awaiting owner confirmation.',
  items: [
    {
      number: '01',
      title: 'Ladies Tailoring',
      status: 'Confirmed category',
      description:
        '[Placeholder — Garment list, fitting process, and customization scope to be provided by the owner.]',
      isConfirmed: true,
    },
    {
      number: '02',
      title: 'Hand Embroidery Works',
      status: 'Confirmed category',
      description:
        '[Placeholder — Embroidery techniques, thread options, and motif catalogue to be provided by the owner.]',
      isConfirmed: true,
    },
    {
      number: '03',
      title: '[Additional Service Slot]',
      status: 'Pending owner input',
      description:
        'Reserved row for any additional tailoring, finishing, or consultation offering verified by the business.',
      isConfirmed: false,
    },
    {
      number: '04',
      title: '[Additional Service Slot]',
      status: 'Pending owner input',
      description:
        'Reserved row — will be populated or removed during content integration in a future milestone.',
      isConfirmed: false,
    },
  ],
  cta: { label: 'View Services Outline', to: '/services' },
};

export const GALLERY_PREVIEW_CONTENT = {
  eyebrow: '04 · Design Gallery Preview',
  heading: 'Plates awaiting real work.',
  summary:
    'Select any plate to inspect the interactive preview frame. All visuals below are temporary editorial placeholders designed for effortless replacement.',
  plates: [
    {
      id: 'plate-01',
      code: 'Plate 01',
      title: 'Zari & Beadwork Study',
      discipline: 'Hand Embroidery Placeholder',
      note: 'Temporary concept photograph illustrating the framing ratio and tonal palette for close-up embroidery documentation.',
      media: MEDIA_ASSETS.craftZariMacro,
      layout: 'tall',
    },
    {
      id: 'plate-02',
      code: 'Plate 02',
      title: 'Ivory Silk Drape Study',
      discipline: 'Textile Presentation Placeholder',
      note: 'Temporary concept photograph demonstrating portrait gallery rhythm and warm ivory tonal harmony.',
      media: MEDIA_ASSETS.gallerySilkDrape,
      layout: 'offset',
    },
    {
      id: 'plate-03',
      code: 'Plate 03',
      title: 'Worktable & Frame Study',
      discipline: 'Studio Process Placeholder',
      note: 'Temporary square editorial frame reserved for authentic workshop, hoop, or finishing-table photography.',
      media: MEDIA_ASSETS.galleryEmbroideryHoop,
      layout: 'square',
    },
  ],
  cta: { label: 'Gallery Outline', to: '/gallery' },
};

export const ENQUIRY_CTA_CONTENT = {
  eyebrow: '05 · Enquiries',
  heading: 'Begin a quiet conversation.',
  body: "A simple, structured enquiry experience is planned for an upcoming milestone — connecting visitors directly with Anu's Designers in Salem, Tamil Nadu.",
  primaryCta: { label: 'Open Enquiry Preview', to: '/enquire' },
  contactPlaceholders: [
    {
      label: 'Studio Address',
      value: '[Placeholder — Salem street address pending]',
    },
    {
      label: 'Telephone / WhatsApp',
      value: '[Placeholder — Verified number pending]',
    },
    {
      label: 'Studio Hours',
      value: '[Placeholder — Operating hours pending]',
    },
  ],
};

export const UPCOMING_PAGES = {
  craft: {
    eyebrow: 'Craftsmanship · Planned Milestone',
    title: 'Craftsmanship Stories',
    description:
      "This route is reserved for Anu's Designers' full craftsmanship showcase once verified embroidery techniques, tailoring processes, and original photography are supplied.",
  },
  services: {
    eyebrow: 'Services · Planned Milestone',
    title: 'Tailoring & Embroidery Services',
    description:
      'This route is reserved for the verified service directory, garment categories, and consultation guidance. No unverified services or prices are displayed in M01.',
  },
  gallery: {
    eyebrow: 'Design Gallery · Planned Milestone',
    title: 'Design Gallery',
    description:
      "This route is reserved for a curated collection of real photographs from Anu's Designers. Temporary concept plates remain visible on the homepage preview only.",
  },
  enquire: {
    eyebrow: 'Enquiries · Planned Milestone',
    title: 'Client Enquiries',
    description:
      'The React Hook Form and Zod validation foundation is prepared in client/src/lib/schemas.js. The complete enquiry workflow and contact submission endpoint are intentionally deferred beyond M01.',
  },
};
