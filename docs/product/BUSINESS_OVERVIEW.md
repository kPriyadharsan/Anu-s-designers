# Business Overview — Anu's Designers

> **Requirement Status Legend**
> - **CONFIRMED** — Verified directly in the current repository (`main` @ `18bb877`) or confirmed business facts.
> - **PROPOSED** — Recommended system design or operational approach awaiting owner review.
> - **NEEDS OWNER CONFIRMATION** — Unverified business detail that must not be assumed or hardcoded.

---

## 1. Identity & Scope

| Field | Detail | Status |
| --- | --- | --- |
| Business name | Anu's Designers | **CONFIRMED** |
| Category | Ladies Tailoring & Hand Embroidery Works | **CONFIRMED** |
| Location (city/state/country) | Salem, Tamil Nadu, India | **CONFIRMED** |
| Confirmed service #1 | Hand Embroidery Works | **CONFIRMED** |
| Confirmed service #2 | Ladies Tailoring | **CONFIRMED** |
| Unconfirmed sub-services | Bridal Blouse Stitching, Aari Work, Zardozi Work, Other Custom Orders | **NEEDS OWNER CONFIRMATION** |
| Street address & landmark | Not yet provided | **NEEDS OWNER CONFIRMATION** |
| Phone & WhatsApp number | Not yet provided | **NEEDS OWNER CONFIRMATION** |
| Opening hours & weekly holiday | Not yet provided | **NEEDS OWNER CONFIRMATION** |
| Official social media links | Not yet verified (note: `client/public/images/portfolio/` contains images marked `"Anu'S"` / `"Anu's Design Studio"`) | **NEEDS OWNER CONFIRMATION** |
| History, years, awards, testimonials | None verified — do not invent | **NEEDS OWNER CONFIRMATION** |
| Pricing, advances & turnaround rules | None verified — do not invent | **NEEDS OWNER CONFIRMATION** |
| Alteration, cancellation & refund policies | Not yet defined | **NEEDS OWNER CONFIRMATION** |

---

## 2. Current Platform Baseline (Verified from Codebase)

Inspecting the actual repository (`main` @ `18bb877`, clean working tree):

- **Frontend (`client/`):** React 19.3, Vite 8.4 (Rolldown), JavaScript/JSX, Tailwind CSS v4.3, React Router 7.18, GSAP 3.15 + ScrollTrigger, Motion 15.0, Three.js 0.188, React Hook Form 7.94 + Zod 4.6, Lucide React 1.96. **CONFIRMED**
- **Public Routes:** `/` (Home with WebGL 3D silk saree story), `/craft`, `/services`, `/gallery` (11 supplied photos, 2 pending categories), `/enquire` (frontend-only preview form), `*` (404). **CONFIRMED**
- **Brand Identity:** Peacock Green (`#174B3F`, `#103A32`), Warm Ivory (`#F7F3EC`), Soft Sage (`#E7ECE5`), Antique Gold (`#B58A4A`, `#D6B57B` on dark), Selective Wine (`#702B3A`), Ink (`#24231F` / `#625B52`). Fonts: `Space Grotesk`, `Manrope`, selective `Cormorant Garamond`. **CONFIRMED**
- **Backend (`server/`):** Express 5.3 (ES modules), Mongoose 9.13, dotenv 18, Helmet 9, CORS 2.8. Only `GET /api/health` is implemented; `server/src/models/` is empty (`.gitkeep` only). Graceful degraded startup when MongoDB is offline. **CONFIRMED**
- **Repository Discrepancy Noted:** `README.md` still describes an earlier M02 snapshot (burgundy CTA, 3 concept visuals, `"Beauty lives in the details."`). The actual code is at M02.1.4–M02.1.8 (Peacock Green × Ivory × Gold, 11 real portfolio photos, Three.js 3D hero, `"Good work is in the details."`). **CONFIRMED**
- **Image Permissions:** 11 supplied garment photos live in `client/public/images/portfolio/`. Two photos (`plum-scalloped-back.jpg`, `wine-beaded-gown.jpg`) show identifiable people. Publication permission for all 11 photos has not yet been independently confirmed. **NEEDS OWNER CONFIRMATION**

---

## 3. Product Goal

Transform the boutique showcase into the **simplest reliable digital platform** for Anu's Designers — not a heavy ERP. **PROPOSED**

The platform should solve five practical problems:

1. **Public showcase & trust:** Help new customers understand the two confirmed services, browse real work with photo codes, and send enquiries effortlessly on mobile. **PROPOSED**
2. **Enquiry capture:** Replace the preview-only `/enquire` form with real saved enquiries linked to gallery photo codes and optional WhatsApp follow-up. **PROPOSED**
3. **Customer & measurement memory:** Stop losing phone numbers, preferences, and past measurements across paper notebooks and chat messages. **PROPOSED**
4. **Clear order & workroom tracking:** Let the owner and staff see today's urgent orders, pending measurements, fittings, alterations, and overdue pieces at a glance. **PROPOSED**
5. **Privacy-safe portfolio management:** Let the owner add new designs and control visibility without accidentally publishing unapproved customer photos. **PROPOSED**

---

## 4. Non-Goals (Keeping It Simple)

To avoid over-engineering, the platform intentionally excludes these in v1: **PROPOSED**

- Online payments / checkout / shopping cart
- Inventory / fabric-meter accounting & supplier PO management
- Payroll, HR attendance, or complex accounting/GST ledgers
- Multi-branch franchise management
- Separate mobile apps (responsive web / installable PWA works on phones and tablets)
- Automated AI chatbots or unverified instant price calculators

---

## 5. Success Principles

- **Mobile-first operations:** Most studio updates happen on a phone or small tablet while holding fabric or measuring tape. **PROPOSED**
- **One web app, calm boundaries:** Single React frontend + single Express/MongoDB backend with clean role-protected areas. **PROPOSED**
- **Honest states:** Never display fabricated prices, fake reviews, unconfirmed services, or unapproved customer photos. **CONFIRMED**
- **Clarity over decoration inside admin/workroom:** Reserve Three.js and scroll storytelling for the public homepage; keep operational screens fast, bright, high-contrast, and calm. **PROPOSED**
