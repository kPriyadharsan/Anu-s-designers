import { MEDIA_ASSETS } from './media.js';

/**
 * Centralized editorial content registry for Anu's Designers (M02.1).
 *
 * VERIFIED BUSINESS FACTS ONLY:
 * - Name: Anu's Designers
 * - Category: Ladies Tailoring & Hand Embroidery Works
 * - Location: Salem, Tamil Nadu, India
 *
 * All editorial concept copy is written with restraint so the website feels
 * complete and refined while inventing zero founder history, credentials,
 * pricing, contact details, testimonials, or unconfirmed services.
 */

export const SITE_META = {
  businessName: "Anu's Designers",
  monogram: 'A',
  category: 'Ladies Tailoring & Hand Embroidery Works',
  locationShort: 'Salem, Tamil Nadu',
  locationFull: 'Salem, Tamil Nadu, India',
  conceptNotice: 'Concept Presentation · Owner details & photography to be finalized',
};

export const HERO_CONTENT = {
  eyebrow: 'Salem · Tamil Nadu · India',
  titleLineOne: "Anu's",
  titleLineTwo: 'Designers',
  subtitle: 'Ladies Tailoring & Hand Embroidery Works',
  supportingLine:
    'Quiet elegance shaped through proportion, handwork, and measured craft.',
  primaryCta: { label: 'Explore Collection', to: '/gallery' },
  secondaryCta: { label: 'Discover Our Craft', to: '/craft' },
  media: MEDIA_ASSETS.heroAtelier,
};

export const BRAND_INTRO_CONTENT = {
  eyebrow: 'The Atelier',
  heading: 'Tailored presence. Quiet precision.',
  lead: "Anu's Designers brings together ladies tailoring and hand embroidery works in Salem, Tamil Nadu — framed within a calm editorial space built to let thoughtful craftsmanship take centre stage.",
  note: 'Studio narrative, founding details, and visit guidance will be finalized directly with the owner.',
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
      label: 'Studio Visits',
      value: 'Appointment details upon confirmation',
    },
  ],
};

export const CRAFTSMANSHIP_HOME_CONTENT = {
  eyebrow: 'Craftsmanship',
  heading: 'Two disciplines. One measured hand.',
  summary:
    'Hand embroidery works and ladies tailoring form the verified foundation of the studio. All photography displayed below serves as an illustrative visual concept.',
  items: [
    {
      id: 'hand-embroidery',
      index: '01',
      roman: 'I',
      label: 'Hand Embroidery Works',
      title: 'Fine needlework & surface ornament.',
      description:
        'A visual study celebrating rhythm, density, and delicate surface detail — prepared to welcome original close-up work from Anu’s Designers.',
      note: 'Specific embroidery styles will be confirmed directly with the studio.',
      media: MEDIA_ASSETS.craftZariMacro,
      cta: { label: 'Discover Hand Embroidery', to: '/craft#embroidery' },
    },
    {
      id: 'ladies-tailoring',
      index: '02',
      roman: 'II',
      label: 'Ladies Tailoring',
      title: 'Balanced silhouette & clean structure.',
      description:
        'Dedicated to calm proportion, seam alignment, and comfortable finish — crafted around how a garment moves and sits.',
      note: 'Confirmed garment categories will be published upon owner review.',
      media: MEDIA_ASSETS.craftTailoring,
      cta: { label: 'Discover Ladies Tailoring', to: '/craft#tailoring' },
    },
  ],
};

export const SERVICES_DATA = [
  {
    id: 'hand-embroidery',
    number: '01',
    title: 'Hand Embroidery Works',
    status: 'Confirmed Discipline',
    isConfirmed: true,
    media: MEDIA_ASSETS.detailZariBorder,
    craftMedia: MEDIA_ASSETS.craftZariMacro,
    shortDescription:
      'Surface craft combining measured motif placement, fine stitching, and quiet visual harmony.',
    fullDescription:
      'Dedicated to the confirmed hand embroidery works discipline of Anu’s Designers. Whether exploring a subtle border accent or a detailed focal motif, begin a conversation around your fabric, tone, and preferred finish.',
    enquireTopics: [
      'Motif placement, border balance, and surface density discussions',
      'Thread tone and silk-pairing guidance during consultation',
      'Timeline inquiries for an upcoming occasion or festive date',
      'Enquiries linked to any plate reference from the gallery',
    ],
    note: 'Specific embroidery techniques are kept pending confirmation until verified by the studio. No fixed prices are listed.',
    ctaLabel: 'Enquire About Embroidery',
  },
  {
    id: 'ladies-tailoring',
    number: '02',
    title: 'Ladies Tailoring',
    status: 'Confirmed Discipline',
    isConfirmed: true,
    media: MEDIA_ASSETS.detailSilkTape,
    craftMedia: MEDIA_ASSETS.detailShearsChalk,
    shortDescription:
      'Custom garment construction framed around proportion, clean finishing, and enduring comfort.',
    fullDescription:
      'Dedicated to the confirmed ladies tailoring discipline of Anu’s Designers in Salem, Tamil Nadu. Share your fabric notes, silhouette preferences, and timing to prepare for a personal studio conversation.',
    enquireTopics: [
      'Custom tailoring requirements and preferred garment notes',
      'Measurement, fitting, and fabric-readiness questions',
      'Coordinating tailoring smoothly alongside hand embroidery work',
      'Scheduling inquiries prior to visiting the Salem studio',
    ],
    note: 'Specific garment offerings remain pending confirmation until verified by the owner. No prices or turnaround guarantees are stated.',
    ctaLabel: 'Enquire About Tailoring',
  },
];

export const UNCONFIRMED_SERVICE_SLOTS = [
  {
    id: 'unconfirmed-bridal-blouse',
    title: 'Bridal Blouse Stitching',
    status: 'Pending Verification',
    note: 'Tentative category awaiting confirmation from Anu’s Designers before being listed as an active offering.',
  },
  {
    id: 'unconfirmed-aari',
    title: 'Aari Work',
    status: 'Pending Verification',
    note: 'Tentative hand-embroidery sub-category held for studio verification.',
  },
  {
    id: 'unconfirmed-zardozi',
    title: 'Zardozi Work',
    status: 'Pending Verification',
    note: 'Tentative hand-embroidery sub-category held for studio verification.',
  },
  {
    id: 'unconfirmed-custom',
    title: 'Additional Offerings',
    status: 'Reserved for Review',
    note: 'Space reserved for any further tailoring or finishing offerings verified directly by the owner.',
  },
];

export const SERVICES_HOME_CONTENT = {
  eyebrow: 'Featured Services',
  heading: 'Disciplines shaped for enquiry.',
  summary:
    'Two confirmed disciplines anchor the studio. Potential sub-services remain clearly separated until verified by Anu’s Designers.',
  cta: { label: 'Explore All Services', to: '/services' },
};

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Studies', published: true },
  { id: 'hand-embroidery', label: 'Hand Embroidery', published: true },
  { id: 'ladies-tailoring', label: 'Ladies Tailoring', published: true },
  {
    id: 'bridal-designs',
    label: 'Bridal Designs',
    published: false,
    pendingTitle: 'Bridal Designs — Curating Original Work',
    pendingDescription:
      'Reserved exclusively for verified bridal commissions created by Anu’s Designers. Illustrative stock photos are intentionally omitted so only genuine work appears here once supplied.',
  },
  {
    id: 'custom-designs',
    label: 'Custom Designs',
    published: false,
    pendingTitle: 'Custom Designs — Curating Original Work',
    pendingDescription:
      'Reserved for bespoke custom garments photographed at Anu’s Designers once the studio shares approved portfolio images.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'AD-HE-01',
    title: 'Zari Medallion Study',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: true,
    media: MEDIA_ASSETS.detailZariMedallion,
    note: 'Illustrative concept study exploring medallion geometry, antique gold thread, and fine pearl placement on deep burgundy silk. Not a completed customer garment.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-LT-01',
    title: 'Linen & Tailoring Table',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: true,
    media: MEDIA_ASSETS.craftTailoring,
    note: 'Illustrative concept still life capturing calm daylight framing around raw silk, measuring tape, chalk, and brass shears. Replace with studio photography.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-HE-02',
    title: 'Pearl & Needle Detail',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: true,
    media: MEDIA_ASSETS.detailPearlNeedle,
    note: 'Illustrative macro study focusing on delicate pearl stitching and botanical leaf contours on crimson weave.',
    layoutSpan: 'square',
  },
  {
    id: 'AD-LT-02',
    title: 'Silk Drape & Measure',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: true,
    media: MEDIA_ASSETS.detailSilkTape,
    note: 'Illustrative concept detail highlighting muted beige raw silk selvedge and quiet preparation at the cutting table.',
    layoutSpan: 'wide',
  },
  {
    id: 'AD-HE-03',
    title: 'Burgundy Border Sweep',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: true,
    media: MEDIA_ASSETS.detailBurgundySilk,
    note: 'Illustrative concept study presenting rich silk folds framed by scalloped champagne-gold edging.',
    layoutSpan: 'wide',
  },
  {
    id: 'AD-LT-03',
    title: 'Shears & Tailor Chalk',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: true,
    media: MEDIA_ASSETS.detailShearsChalk,
    note: 'Illustrative square composition celebrating essential tools of calm ladies tailoring on warm ivory linen.',
    layoutSpan: 'square',
  },
];

export const GALLERY_HOME_CONTENT = {
  eyebrow: 'Selected Portfolio',
  heading: 'Frames in silk & detail.',
  summary:
    'A curated visual preview illustrating the palette and editorial direction proposed for Anu’s Designers. Select any frame to inspect closely or begin an enquiry with its reference.',
  featuredIds: ['AD-HE-01', 'AD-LT-03', 'AD-HE-02'],
  cta: { label: 'View Complete Gallery', to: '/gallery' },
};

export const BRAND_STATEMENT_CONTENT = {
  eyebrow: 'Editorial Direction',
  quote: 'Beauty lives in the details.',
  attribution: 'Proposed brand statement — creative direction concept.',
};

export const ENQUIRY_CTA_CONTENT = {
  eyebrow: 'Enquiries',
  heading: 'Begin a quiet conversation.',
  body: "Share your tailoring or hand embroidery requirement, or reference a visual plate directly from the gallery. Verified WhatsApp contact will connect once confirmed by the studio.",
  primaryCta: { label: 'Start an Enquiry', to: '/enquire' },
  whatsappPlaceholder: {
    label: 'WhatsApp Coming Upon Verification',
    note: 'Direct WhatsApp messaging activates once Anu’s Designers confirms the studio number.',
  },
  contactPlaceholders: [
    {
      label: 'City',
      value: 'Salem, Tamil Nadu, India',
    },
    {
      label: 'Studio Address',
      value: 'To be confirmed with owner',
    },
    {
      label: 'Telephone / WhatsApp',
      value: 'To be confirmed with owner',
    },
    {
      label: 'Studio Hours',
      value: 'To be confirmed with owner',
    },
  ],
};

export const CRAFT_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Our Craft · Salem, Tamil Nadu',
    title: 'Quiet work. Measured by hand.',
    subtitle:
      'An editorial view into the two verified disciplines of Anu’s Designers — composed around texture, balance, and generous visual breathing room.',
    media: MEDIA_ASSETS.craftHero,
  },
  intro: {
    eyebrow: 'Preface',
    heading: 'Craft presented without noise.',
    body: 'This chapter celebrates textile detail through measured pacing and tactile photography. No unverified history, years of operation, awards, or credentials are claimed — only the craft disciplines confirmed for Anu’s Designers.',
    note: 'Original studio notes and workshop photographs will complete this story upon owner review.',
  },
  chapters: [
    {
      id: 'embroidery',
      number: '01',
      eyebrow: 'Hand Embroidery Works',
      title: 'Texture that rewards a closer look.',
      body: 'From thread tension to balanced border spacing, hand embroidery turns a serene surface into something enduring. Every visual study here illustrates the editorial lens prepared for the studio’s own work.',
      note: 'Verified stitch styles and thread palettes will be added with studio input.',
      media: MEDIA_ASSETS.craftZariMacro,
      secondaryMedia: MEDIA_ASSETS.detailPearlNeedle,
      cta: { label: 'Enquire About Embroidery', to: '/enquire?service=hand-embroidery' },
    },
    {
      id: 'tailoring',
      number: '02',
      eyebrow: 'Ladies Tailoring',
      title: 'Structure felt before it is seen.',
      body: 'Balanced tailoring relies on calm proportion, clean seams, and quiet comfort in movement. This editorial chapter stands ready to showcase real silhouettes and finishing details from the Salem studio.',
      note: 'Verified garment categories and fitting flow will be added with studio input.',
      media: MEDIA_ASSETS.craftTailoring,
      secondaryMedia: MEDIA_ASSETS.detailShearsChalk,
      cta: { label: 'Enquire About Tailoring', to: '/enquire?service=ladies-tailoring' },
    },
  ],
  detailsStrip: {
    eyebrow: 'Macro Studies',
    heading: 'Moments between stitch and finish.',
    caption: 'Illustrative concept crops — see ASSETS.md for provenance and replacement paths.',
    plates: [
      {
        id: 'detail-01',
        label: 'Study I · Border Geometry',
        caption: 'Scalloped antique gold zari study along burgundy silk.',
        media: MEDIA_ASSETS.detailZariBorder,
      },
      {
        id: 'detail-02',
        label: 'Study II · Drape & Measure',
        caption: 'Warm beige raw silk selvedge alongside a curled measuring tape.',
        media: MEDIA_ASSETS.detailSilkTape,
      },
    ],
  },
  storyBand: {
    eyebrow: 'Studio Rhythm · Proposed Flow',
    quote: 'Every calm silhouette begins with patience at the table.',
    caption: 'Proposed editorial narrative — workflow details to be confirmed with the studio.',
    sequence: [
      {
        step: 'I',
        title: 'Material & Reference',
        description:
          'A calm review of fabric, tone, and any visual references brought to the studio.',
      },
      {
        step: 'II',
        title: 'Detail & Handwork',
        description:
          'Measured layout and surface craft guided by balance and finish.',
      },
      {
        step: 'III',
        title: 'Tailoring & Handover',
        description:
          'Final construction, careful pressing, and presentation prepared with care.',
      },
    ],
  },
};

export const SERVICES_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Services · Anu’s Designers',
    title: 'Clear scope. Thoughtful enquiry.',
    subtitle:
      'Explore the two confirmed disciplines of Anu’s Designers in Salem, Tamil Nadu. Unconfirmed sub-services remain clearly separated, with no fabricated pricing or guarantees.',
  },
  intro: {
    eyebrow: 'Consultation Approach',
    heading: 'Begin with what you have in mind.',
    body: 'Choose either confirmed discipline below to jump directly to details or open the enquiry form pre-selected for your conversation.',
  },
  pendingSection: {
    eyebrow: 'Awaiting Owner Confirmation',
    heading: 'Additional categories under review.',
    summary:
      'The terms below are held separately as unconfirmed possibilities until verified, renamed, or removed by Anu’s Designers.',
  },
};

export const GALLERY_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Design Gallery · Concept Portfolio',
    title: 'Studies in cloth & handwork.',
    subtitle:
      'Browse across confirmed disciplines, open any study full screen with keyboard navigation, or carry its reference ID directly into an enquiry.',
  },
  disclosure:
    'Visual Concept Disclosure: Plates shown here are illustrative concept visuals and macro studies prepared to demonstrate layout and palette — not genuine completed garments from Anu’s Designers. Bridal Designs and Custom Designs remain unpublished until original photography is supplied.',
};

export const ENQUIRY_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Private Enquiry · Salem, Tamil Nadu',
    title: 'Share what you have in mind.',
    subtitle:
      'Outline your hand embroidery or tailoring enquiry below — including optional occasion notes, preferred timing, and any reference plate from the gallery.',
  },
  demoBanner: {
    title: 'Interactive Concept Preview',
    body: 'Form validation runs live in the browser and displays a local preview confirmation only. Messages are not yet transmitted to Anu’s Designers until backend submission is connected.',
  },
  serviceOptions: [
    { value: 'hand-embroidery', label: 'Hand Embroidery Works' },
    { value: 'ladies-tailoring', label: 'Ladies Tailoring' },
    { value: 'general', label: 'General Boutique Enquiry' },
  ],
  occasionSuggestions: [
    'Wedding / Bridal',
    'Festive Occasion',
    'Family Function',
    'Everyday / Custom Wear',
  ],
};
