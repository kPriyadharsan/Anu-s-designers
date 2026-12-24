# Frontend Information Architecture & Sitemap

Separates the platform into four clean areas inside **one React Router application (`client/src/App.jsx`)**. Every route uses lazy code-splitting so public visitors never download admin or workroom bundles (and admin users never download Three.js!).

---

## 1. Visual Sitemap

```mermaid
flowchart TD
    Root["Anu's Designers Web Platform"]
    Root --> Pub["A. Public Customer Website<br/>(No Login · Existing Brand Layout)"]
    Root --> Track["D. Customer Order Experience<br/>(Private Token Link · No Account)"]
    Root --> Admin["B. Owner / Admin Dashboard<br/>(Login Required · role: owner)"]
    Root --> Work["C. Staff / Tailor Workspace<br/>(Login Required · role: staff)"]

    Pub --> P1["/ — Home (CONFIRMED)"]
    Pub --> P2["/craft — Our Craft (CONFIRMED)"]
    Pub --> P3["/services — Services (CONFIRMED)"]
    Pub --> P4["/gallery — Gallery (CONFIRMED)"]
    Pub --> P5["/enquire — Enquire (CONFIRMED UI)"]
    Pub --> P6["* — 404 Not Found (CONFIRMED)"]

    Track --> T1["/track/:token — Order Status (PROPOSED)"]

    Admin --> A0["/login — Staff & Owner Sign In (PROPOSED)"]
    Admin --> A1["/admin — Today's Studio Overview (PROPOSED)"]
    Admin --> A2["/admin/enquiries — Enquiry Inbox (PROPOSED)"]
    Admin --> A3["/admin/customers — Customers List (PROPOSED)"]
    Admin --> A4["/admin/customers/:id — Customer Detail & Measurements (PROPOSED)"]
    Admin --> A5["/admin/customers/:id/measure — Record / Edit Measurements (PROPOSED)"]
    Admin --> A6["/admin/orders — Orders & Workroom Board (PROPOSED)"]
    Admin --> A7["/admin/orders/new — Create Order (PROPOSED)"]
    Admin --> A8["/admin/orders/:id — Order Detail, Payments & Slip (PROPOSED)"]
    Admin --> A9["/admin/gallery — Gallery & Consent Manager (PROPOSED)"]
    Admin --> A10["/admin/settings — Templates, Services, Staff & Studio Info (PROPOSED)"]

    Work --> W1["/workroom — My Assigned Jobs (PROPOSED)"]
    Work --> W2["/workroom/orders/:id — Job Detail & Progress (PROPOSED)"]
    Work --> W3["/workroom/customers/:id/measure — View / Log Measurements (PROPOSED)"]
```

---

## 2. Layout Shells

| Shell | Routes | Chrome & Visual Rules | Performance Rule | Status |
| --- | --- | --- | --- | --- |
| **Public Boutique Layout** *(existing `Layout.jsx`)* | `/`, `/craft`, `/services`, `/gallery`, `/enquire`, `*` | Scroll-aware `Navbar`, `Footer`, expressive GSAP/Motion storytelling, Three.js hero on `/` only | Preserve existing chunking; `three-vendor` only loads on `/` | **CONFIRMED** |
| **Minimal Tracking Layout** | `/track/:token`, `/login` | Clean `BrandMark` header (no full nav distractions), warm ivory `#F7F3EC` background, white card container, calm footer | Zero GSAP scroll triggers, zero Three.js | **PROPOSED** |
| **Admin Dashboard Shell** (`AdminLayout.jsx`) | `/admin/**` | Fixed collapsible left sidebar on desktop (`>= 1024px`, `#103A32` deep peacock or crisp `#FFFFFF` + `#DDD5C8` border); bottom tab bar / simple menu drawer on mobile (`< 1024px`); top context bar showing page title + quick `+ New Order` button | Zero Three.js, zero heavy scroll animations — fast tabular & card rendering | **PROPOSED** |
| **Staff Workroom Shell** (`WorkroomLayout.jsx`) | `/workroom/**` | Ultra-simple mobile-first top bar (`BrandMark` + role pill + Sign Out), single-column card layout, large `>= 48px` action buttons | Built for phones & mid-range shop tablets | **PROPOSED** |

---

## 3. Mobile Navigation Inside `/admin` — **PROPOSED**

Keep mobile bottom bar capped at **5 crisp thumb targets**:
1. **Today** (`/admin`)
2. **Enquiries** (`/admin/enquiries`)
3. **Orders** (`/admin/orders`)
4. **Customers** (`/admin/customers`)
5. **More** (opens sheet with **Gallery**, **Settings**, **View Public Site**, **Sign Out**)

---

## 4. Brand Identity Continuity

Reuse the **exact existing design system** across every new screen:
- Palette: `#F7F3EC` ivory ground, `#FFFFFF` cards, `#E7ECE5` sage subtle planes, `#174B3F` / `#103A32` peacock primary actions, `#702B3A` wine alerts/overdue/pending flags, `#B58A4A` subtle antique-gold dividers, `#DDD5C8` borders. **CONFIRMED** tokens; dashboard reuse **PROPOSED**.
- Typography: `Space Grotesk` (headings, numbers, buttons), `Manrope` (body, tables, form inputs). Skip decorative italic `Cormorant Garamond` inside dense data views for maximum scannability! **PROPOSED**
- Accessibility: Keep `>= 12px` text floor, `>= 4.5:1` contrast, `>= 44–48px` touch targets, and explicit text/icon status labels (never colour alone!). **CONFIRMED** standard.

---

## 5. SEO & Indexing Rules — **PROPOSED**

- Public routes (`/`, `/craft`, `/services`, `/gallery`, `/enquire`): indexable, Open Graph/WhatsApp previews, canonical URLs, `sitemap.xml`.
- Private / operational routes (`/login`, `/admin/**`, `/workroom/**`, `/track/**`): `noindex, nofollow` meta header + excluded from `sitemap.xml` + `robots.txt` disallow.
