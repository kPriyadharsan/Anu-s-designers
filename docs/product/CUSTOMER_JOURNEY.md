# Customer Journey — Anu's Designers

Maps every touchpoint from first discovery to post-delivery handover. Clearly separates **what exists today** from **proposed additions** and **owner-confirmed details**.

---

## 1. End-to-End Customer Journey Table

| # | Stage | Customer Action | System / Studio Support | Current Status |
| --- | --- | --- | --- | --- |
| 1 | **Discover** | Finds Anu's Designers via search, Instagram, referral, or walk-in | `/` Home page (3D saree hero, clear headline, Salem identity); SEO/OG tags *(planned)* | **CONFIRMED** (website live locally); SEO tags **PROPOSED** |
| 2 | **Explore Services** | Understands what the studio does | `/craft` (how work is done) & `/services` (Hand Embroidery Works, Ladies Tailoring, honest pending list) | **CONFIRMED** |
| 3 | **Browse Designs** | Looks at previous real work & picks ideas | `/gallery` with category filters, lightbox, and unique photo codes (`AD-HE-xx`, `AD-LT-xx`) | **CONFIRMED** (11 photos); Bridal/Custom tabs **NEEDS OWNER CONFIRMATION** |
| 4 | **Contact the Studio** | Wants to call, message on WhatsApp, or visit | Clickable phone/WhatsApp link & studio map/hours once owner confirms details | **NEEDS OWNER CONFIRMATION** |
| 5 | **Submit Enquiry** | Sends name, phone, service, optional occasion/date/photo code | `/enquire` saves to MongoDB via `POST /api/enquiries` and returns an enquiry ID | UI **CONFIRMED** (demo-only today); live persistence **PROPOSED** |
| 6 | **Discuss Requirements** | Talks through fabric, sleeve/neck shape, embroidery density, deadline | Owner updates enquiry notes; optional customer reference photos stored privately | **PROPOSED** |
| 7 | **Provide Measurements** | Visits studio for measurement taking (or submits approved existing profile) | Owner/staff records garment-specific measurements under customer profile | **PROPOSED**; whether remote self-measuring is accepted **NEEDS OWNER CONFIRMATION** |
| 8 | **Confirm Design & Quotation** | Reviews agreed work scope, total price, advance amount & expected date | Studio sends clear summary (verbal/WhatsApp/printed slip) and records confirmation | **PROPOSED**; quotation & advance rules **NEEDS OWNER CONFIRMATION** |
| 9 | **Confirm Order** | Drops off fabric, pays agreed advance (if applicable), gets Order Number | Order created (`AD-YYYY-####`), status set to `confirmed` / `measurements_pending`, optional tracking link shared | **PROPOSED** |
| 10 | **Follow Work Progress** | Checks "Is my outfit ready?" without repeated calls | Read-only `/track/:token` page showing friendly status timeline & expected date — no login needed | **PROPOSED**; whether customers want online tracking **NEEDS OWNER CONFIRMATION** |
| 11 | **Fitting / Alteration** | Tries outfit if fitting is scheduled; requests adjustments if needed | Status `awaiting_fitting` → `alterations` (notes logged) or straight to `ready_for_collection` | **PROPOSED**; which garments need fittings **NEEDS OWNER CONFIRMATION** |
| 12 | **Collect or Receive Garment** | Inspects final finish, settles balance, collects garment | Order marked `delivered`, balance recorded, actual completion date stamped | **PROPOSED**; pickup-only vs courier delivery **NEEDS OWNER CONFIRMATION** |
| 13 | **Optional Portfolio Consent** | Agrees (or declines) to let studio share finished garment photo online | Explicit opt-in consent recorded; default is `private` (never published automatically) | **PROPOSED** |

---

## 2. Customer Experience Guardrails

- **No forced customer login:** First-time visitors and repeat clients should browse, enquire, and check an order via a private shareable token link (`/track/:token`) without remembering a password. **PROPOSED**
- **Plain, respectful English:** Continue the M02.1.4 writing standard — short sentences, everyday words, zero confusing tailoring jargon on public screens. **CONFIRMED**
- **Honest expectations:** Until prices, timelines, and WhatsApp details are confirmed by the owner, the site must keep saying "To be confirmed" / "Enquire directly" rather than guessing. **CONFIRMED**
- **Tamil language consideration:** Decide later whether a simple Tamil toggle or bilingual labels help local Salem customers. **NEEDS OWNER CONFIRMATION**

---

## 3. Entry Points into `/enquire`

All discovery routes already connect cleanly into the enquiry flow with query parameters: **CONFIRMED**
- From `/services` → `/enquire?service=hand-embroidery` or `/enquire?service=ladies-tailoring`
- From `/` Gallery Preview, `/gallery`, and Lightbox → `/enquire?ref=AD-HE-01&service=hand-embroidery`
- From Navbar / Footer / CTA sections → `/enquire`

---

## 4. Key Friction Risks to Eliminate

1. **Duplicate phone-number chasing:** Pre-filling `?ref=` and saving enquiries directly to MongoDB means customers never repeat which photo they liked. **PROPOSED**
2. **Broken links / fake buttons:** Do not render a live WhatsApp link until the real number is verified; keep the honest placeholder card until then. **CONFIRMED**
3. **Privacy anxiety:** State clearly on `/enquire` and order slips that phone numbers, measurements, and garment photos are kept private inside the studio. **PROPOSED**
