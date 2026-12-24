import { MEDIA_ASSETS } from './media.js';

/**
 * Simple, warm, everyday English content for Anu's Designers (M02.1.4).
 *
 * Confirmed business facts only:
 * - Name: Anu's Designers
 * - Services: Ladies Tailoring & Hand Embroidery Works
 * - Location: Salem, Tamil Nadu, India
 *
 * No invented history, reviews, awards, prices, phone numbers, hours,
 * street address, or unconfirmed services.
 */

export const SITE_META = {
  businessName: "Anu's Designers",
  monogram: 'A',
  category: 'Ladies Tailoring & Hand Embroidery Works',
  locationShort: 'Salem, Tamil Nadu',
  locationFull: 'Salem, Tamil Nadu, India',
  conceptNotice: 'Preview Website · Studio details will be updated once confirmed',
};

export const HERO_CONTENT = {
  eyebrow: 'Salem, Tamil Nadu',
  titleLineOne: "Anu's",
  titleLineTwo: 'Designers',
  subtitle: 'Ladies Tailoring & Hand Embroidery Works',
  supportingLine:
    'Custom stitching and detailed hand embroidery, made with care to suit your style.',
  primaryCta: { label: 'See Our Work', to: '/gallery' },
  secondaryCta: { label: 'How We Work', to: '/craft' },
  media: MEDIA_ASSETS.heroBlouse,
};

export const BRAND_INTRO_CONTENT = {
  eyebrow: 'About Us',
  heading: 'Made with care and attention to detail.',
  lead: "Anu's Designers offers ladies tailoring and hand embroidery works in Salem, Tamil Nadu. We focus on neat stitching, clean finishing, and detailed handwork for every piece.",
  note: 'More about our studio story and visit details will be added once confirmed by the owner.',
  details: [
    {
      label: 'What We Do',
      value: 'Ladies Tailoring & Hand Embroidery Works',
    },
    {
      label: 'Where We Are',
      value: 'Salem, Tamil Nadu, India',
    },
    {
      label: 'Visiting the Studio',
      value: 'Hours and address coming soon',
    },
  ],
};

export const CRAFTSMANSHIP_HOME_CONTENT = {
  eyebrow: 'Our Work',
  heading: 'Two things we do well.',
  summary:
    'Every photo on this site shows real embroidery and tailoring work shared for Anu’s Designers.',
  items: [
    {
      id: 'hand-embroidery',
      index: '01',
      roman: 'I',
      label: 'Hand Embroidery Works',
      title: 'Detailed handmade work.',
      description:
        'Careful floral patterns, beadwork, and clean neck and sleeve borders — sewn neatly by hand to match your fabric and colour.',
      note: 'Ask us which embroidery styles are available when you enquire.',
      media: MEDIA_ASSETS.mauveFloralSleeve,
      cta: { label: 'See Hand Embroidery', to: '/craft#embroidery' },
    },
    {
      id: 'ladies-tailoring',
      index: '02',
      roman: 'II',
      label: 'Ladies Tailoring',
      title: 'Neat, comfortable stitching.',
      description:
        'Clean seams, tidy necklines, and sleeve styles stitched neatly so your outfit looks balanced and feels comfortable to wear.',
      note: 'Let us know what garment you need stitched and we can confirm details.',
      media: MEDIA_ASSETS.bluePleatedSleeve,
      cta: { label: 'See Tailoring Details', to: '/craft#tailoring' },
    },
  ],
};

export const SERVICES_DATA = [
  {
    id: 'hand-embroidery',
    number: '01',
    title: 'Hand Embroidery Works',
    status: 'Confirmed Service',
    isConfirmed: true,
    media: MEDIA_ASSETS.magentaNeckline,
    craftMedia: MEDIA_ASSETS.magentaNeckline,
    shortDescription:
      'Beadwork, floral designs, and neat hand-stitched borders for necklines and sleeves.',
    fullDescription:
      'We do detailed hand embroidery works for silk blouses and garments. Share your saree or fabric colours, and tell us whether you prefer a simple border or a fuller design.',
    enquireTopics: [
      'Neckline and sleeve embroidery ideas',
      'Matching thread and bead colours to your fabric',
      'Sharing a photo from our gallery for a similar look',
      'Checking timing before your event date',
    ],
    note: 'Specific embroidery types and prices are shared directly during your enquiry.',
    ctaLabel: 'Ask About Embroidery',
  },
  {
    id: 'ladies-tailoring',
    number: '02',
    title: 'Ladies Tailoring',
    status: 'Confirmed Service',
    isConfirmed: true,
    media: MEDIA_ASSETS.greenCollarBlouse,
    craftMedia: MEDIA_ASSETS.greenCollarBlouse,
    shortDescription:
      'Neat custom stitching focused on a comfortable fit and clean finishing.',
    fullDescription:
      'We offer ladies tailoring in Salem, Tamil Nadu. Tell us what kind of outfit you need stitched, your sleeve or neckline preference, and when you need it ready.',
    enquireTopics: [
      'Custom stitching and fit questions',
      'Sleeve, collar, and back-neck style ideas',
      'Combining tailoring with hand embroidery',
      'Checking availability before you visit',
    ],
    note: 'Garment options and prices are confirmed directly with the studio.',
    ctaLabel: 'Ask About Tailoring',
  },
];

export const UNCONFIRMED_SERVICE_SLOTS = [
  {
    id: 'unconfirmed-bridal-blouse',
    title: 'Bridal Blouse Stitching',
    status: 'To be confirmed by owner',
    note: 'Listed here only as a possible option until confirmed by the studio.',
  },
  {
    id: 'unconfirmed-aari',
    title: 'Aari Work',
    status: 'To be confirmed by owner',
    note: 'Listed here only as a possible option until confirmed by the studio.',
  },
  {
    id: 'unconfirmed-zardozi',
    title: 'Zardozi Work',
    status: 'To be confirmed by owner',
    note: 'Listed here only as a possible option until confirmed by the studio.',
  },
  {
    id: 'unconfirmed-custom',
    title: 'Other Custom Orders',
    status: 'To be confirmed by owner',
    note: 'Reserved for any extra services the owner wants to add later.',
  },
];

export const SERVICES_HOME_CONTENT = {
  eyebrow: 'Services',
  heading: 'How we can help.',
  summary:
    'These are our two confirmed services. Other specific styles are kept separate until the owner confirms them.',
  cta: { label: 'View All Services', to: '/services' },
};

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Work', published: true },
  { id: 'hand-embroidery', label: 'Hand Embroidery', published: true },
  { id: 'ladies-tailoring', label: 'Ladies Tailoring', published: true },
  {
    id: 'bridal-designs',
    label: 'Bridal',
    published: false,
    pendingTitle: 'Bridal Category — Waiting for Confirmation',
    pendingDescription:
      'We have not opened a separate Bridal category yet until the owner confirms how they want bridal work grouped. You can see all current photos under All Work.',
  },
  {
    id: 'custom-designs',
    label: 'Custom',
    published: false,
    pendingTitle: 'Custom Category — Waiting for Confirmation',
    pendingDescription:
      'We have not opened a separate Custom category yet until the owner confirms how they want custom pieces grouped. You can see all current photos under All Work.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'AD-HE-01',
    title: 'Light Pink Beaded Net Sleeves',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.heroBlouse,
    note: 'Light pink brocade blouse with floral embroidery along the scalloped edge and beaded net sleeves.',
    layoutSpan: 'square',
  },
  {
    id: 'AD-LT-01',
    title: 'Powder Blue Pleated Sleeves',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.bluePleatedSleeve,
    note: 'Powder blue blouse finished with pleated sheer sleeves, silver zari cuff, and a neat beaded neckline border.',
    layoutSpan: 'square',
  },
  {
    id: 'AD-HE-02',
    title: 'Mauve Floral & Teal Knot Sleeve',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.mauveFloralSleeve,
    note: 'Mauve pink silk sleeve covered with teal floral knots, gold and silver leaves, and small copper beads.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-LT-02',
    title: 'Deep Green High-Neck Blouse',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.greenCollarBlouse,
    note: 'Sleeveless high-neck silk blouse with tidy gold beaded trim along the collar and armholes.',
    layoutSpan: 'square',
  },
  {
    id: 'AD-HE-03',
    title: 'Magenta Gold Leaf Neckline',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.magentaNeckline,
    note: 'Deep magenta silk neckline worked with antique gold leaf stitches and clear stones.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-HE-04',
    title: 'Bright Pink Back Vine Work',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.pinkBackVine,
    note: 'Close-up of a bright pink silk blouse back and shoulder with fine gold vines, tiny flowers, and beads.',
    layoutSpan: 'square',
  },
  {
    id: 'AD-HE-05',
    title: 'Turquoise Gold Cuff Border',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.turquoiseGoldCuff,
    note: 'Turquoise brocade silk sleeve finished with a layered gold floral and beaded cuff border.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-HE-06',
    title: 'Teal & Yellow Floral Sleeve',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.tealYellowFloral,
    note: 'Teal silk blouse sleeve featuring bold yellow floral and leaf threadwork with copper beads.',
    layoutSpan: 'square',
  },
  {
    id: 'AD-HE-07',
    title: 'Red Traditional Blouse Back',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    serviceKey: 'hand-embroidery',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.redTraditionalBlouse,
    note: 'Back view of a red silk blouse and saree with full gold and stone handwork across the back and sleeves.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-LT-03',
    title: 'Dark Plum Scalloped Back',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.plumScallopedBack,
    note: 'Dark plum scalloped-back blouse with silver beaded neckline and small hanging beads along the sleeves.',
    layoutSpan: 'tall',
  },
  {
    id: 'AD-LT-04',
    title: 'Wine Beaded Gown',
    category: 'ladies-tailoring',
    categoryLabel: 'Ladies Tailoring',
    serviceKey: 'ladies-tailoring',
    isConceptPlaceholder: false,
    media: MEDIA_ASSETS.wineBeadedGown,
    note: 'Deep wine floor-length gown with white beaded patterns and a wide rounded train.',
    layoutSpan: 'tall',
  },
];

export const GALLERY_HOME_CONTENT = {
  eyebrow: 'Our Gallery',
  heading: 'Some of our recent work.',
  summary:
    'Look through a few examples of our embroidery and tailoring. Tap any photo to view it closely or ask about a similar design.',
  featuredIds: ['AD-HE-04', 'AD-HE-05', 'AD-HE-06'],
  cta: { label: 'See All Photos', to: '/gallery' },
};

export const BRAND_STATEMENT_CONTENT = {
  eyebrow: 'Our Promise of Care',
  quote: 'Good work is in the details.',
  attribution: 'Simple, honest tailoring and hand embroidery in Salem.',
};

export const ENQUIRY_CTA_CONTENT = {
  eyebrow: 'Get in Touch',
  heading: 'Tell us what you need.',
  body: 'Have a saree, fabric, or design photo in mind? Send us the details and let us know if you saw a style you liked in our gallery.',
  primaryCta: { label: 'Ask About a Design', to: '/enquire' },
  whatsappPlaceholder: {
    label: 'WhatsApp Coming Soon',
    note: 'A direct WhatsApp button will be added once the studio confirms its phone number.',
  },
  contactPlaceholders: [
    {
      label: 'City',
      value: 'Salem, Tamil Nadu, India',
    },
    {
      label: 'Shop Address',
      value: 'To be confirmed by owner',
    },
    {
      label: 'Phone / WhatsApp',
      value: 'To be confirmed by owner',
    },
    {
      label: 'Opening Hours',
      value: 'To be confirmed by owner',
    },
  ],
};

export const CRAFT_PAGE_CONTENT = {
  hero: {
    eyebrow: 'How We Work · Salem, Tamil Nadu',
    title: 'Careful stitching. Detailed handwork.',
    subtitle:
      'A closer look at our two main services — hand embroidery works and ladies tailoring.',
    media: MEDIA_ASSETS.redTraditionalBlouse,
  },
  intro: {
    eyebrow: 'Simple Approach',
    heading: 'Every neat finish takes time.',
    body: 'We focus on clean sewing, tidy borders, and balanced patterns that look good from up close and feel comfortable to wear.',
    note: 'More details about our studio process will be added once confirmed by the owner.',
  },
  chapters: [
    {
      id: 'embroidery',
      number: '01',
      eyebrow: 'Hand Embroidery Works',
      title: 'Fine patterns stitched by hand.',
      body: 'Small beads, floral knots, and neat border stitches bring life to silk blouses and festive wear. Every pattern is placed to match the neckline and sleeve shape.',
      note: 'Send us a photo of your fabric or a gallery reference to ask about embroidery options.',
      media: MEDIA_ASSETS.mauveFloralSleeve,
      secondaryMedia: MEDIA_ASSETS.pinkBackVine,
      cta: { label: 'Ask About Embroidery', to: '/enquire?service=hand-embroidery' },
    },
    {
      id: 'tailoring',
      number: '02',
      eyebrow: 'Ladies Tailoring',
      title: 'Neat fit and clean finishing.',
      body: 'From pleated sheer sleeves and high collars to scalloped backs, careful stitching helps every piece sit cleanly and feel easy to wear.',
      note: 'Tell us what outfit you want stitched and we will reply once the enquiry system is live.',
      media: MEDIA_ASSETS.bluePleatedSleeve,
      secondaryMedia: MEDIA_ASSETS.plumScallopedBack,
      cta: { label: 'Ask About Tailoring', to: '/enquire?service=ladies-tailoring' },
    },
  ],
  detailsStrip: {
    eyebrow: 'Close-Up Views',
    heading: 'A closer look at the finish.',
    caption: 'Zoomed-in real photos showing neckline and sleeve border detail.',
    plates: [
      {
        id: 'detail-01',
        label: 'Detail 01 · Back & Sleeve Vine',
        caption: 'Gold vine, flower knots, and seed beads on bright pink silk.',
        media: MEDIA_ASSETS.pinkBackVine,
      },
      {
        id: 'detail-02',
        label: 'Detail 02 · Gold Cuff Border',
        caption: 'Layered floral beadwork along a turquoise brocade sleeve.',
        media: MEDIA_ASSETS.turquoiseGoldCuff,
      },
    ],
  },
  storyBand: {
    eyebrow: 'Simple Process',
    quote: 'Good work starts with listening to what you want.',
    caption: 'General enquiry steps — exact timings will be confirmed directly with the studio.',
    sequence: [
      {
        step: 'I',
        title: 'Share Your Idea',
        description:
          'Show us your fabric, event date, or a photo you liked from our gallery.',
      },
      {
        step: 'II',
        title: 'Plan the Work',
        description:
          'Choose neckline, sleeve, and embroidery details that suit your outfit.',
      },
      {
        step: 'III',
        title: 'Stitch & Finish',
        description:
          'Careful handwork, neat stitching, and final checks before handover.',
      },
    ],
  },
};

export const SERVICES_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Services · Anu’s Designers',
    title: 'Our tailoring and embroidery services.',
    subtitle:
      'We currently confirm two main services: Hand Embroidery Works and Ladies Tailoring. No prices are listed online — please enquire directly.',
  },
  intro: {
    eyebrow: 'Choose a Service',
    heading: 'Pick what you need help with.',
    body: 'Jump to either service below to see photos, what you can ask about, and open the enquiry form.',
  },
  pendingSection: {
    eyebrow: 'Pending Confirmation',
    heading: 'Other options not yet confirmed.',
    summary:
      'These names are common tailoring terms. We are keeping them separate until the owner confirms which ones to list officially.',
  },
};

export const GALLERY_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Gallery · Real Work Photos',
    title: 'Look through our work.',
    subtitle:
      'Filter between Hand Embroidery and Ladies Tailoring. Tap any photo to view it bigger, or ask about a similar design using its photo code.',
  },
  disclosure:
    'All 11 photos shown here are real garment images supplied for this website project.',
};

export const ENQUIRY_PAGE_CONTENT = {
  hero: {
    eyebrow: 'Enquire · Salem, Tamil Nadu',
    title: 'Tell us what you need.',
    subtitle:
      'Share your tailoring or embroidery request, an optional event date, or a photo code from our gallery.',
  },
  demoBanner: {
    title: 'Preview Form Only — Not Sent Yet',
    body: 'You can fill and test this form right now. Messages are not sent to Anu’s Designers yet because the live backend is not connected.',
  },
  serviceOptions: [
    { value: 'hand-embroidery', label: 'Hand Embroidery Works' },
    { value: 'ladies-tailoring', label: 'Ladies Tailoring' },
    { value: 'general', label: 'General Question' },
  ],
  occasionSuggestions: [
    'Wedding',
    'Festival',
    'Family Function',
    'Casual / Custom',
  ],
};
