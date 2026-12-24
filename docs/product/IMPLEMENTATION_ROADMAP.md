# Implementation Roadmap — Phased Delivery

Delivers real business value early while keeping every milestone small, testable, and safe. **Do not start M04 until M03 spec and priority Open Questions are reviewed.**

---

## Recommended Sequence

```mermaid
flowchart LR
    M03["M03<br/>Product Spec<br/>(CURRENT)"] --> M04["M04<br/>Live Enquiries &<br/>Pre-Launch Polish"]
    M04 --> M05["M05<br/>Auth, Owner Shell,<br/>Customers & Measurements"]
    M05 --> M06["M06<br/>Orders, Workroom<br/>& Tracking Link"]
    M06 --> M07["M07<br/>Gallery Manager,<br/>Object Storage & Settings"]
    M07 --> M08["M08<br/>Staff Workspace,<br/>QA & Launch Hardening"]
```

---

### **M04 — Pre-Launch Polish + Live Enquiry Backend** *(Highest immediate ROI)*
- **Frontend polish (from code audit):**
  - Fix `GalleryLightbox` focus trap, entry focus & focus restoration.
  - Fix `schemas.js` phone digit-count rule & past-date guard; print full service label on receipt.
  - Pause off-screen 3D saree `rAF` loop with `IntersectionObserver`.
  - Fix duplicate `pinkBackVine` on `/craft` and include 1 Ladies Tailoring photo in Home `featuredIds`.
  - Add Open Graph / WhatsApp share meta tags, per-route descriptions, `robots.txt`, `sitemap.xml`.
  - Sync stale `README.md` with actual M02.1.4–M02.1.8 state; remove 9 unused M02.1 concept images (`-2.07 MB` from `dist/` — confirm rollback no longer needed) & unused `HeroSection.jsx`.
- **Backend + Live Enquiries:**
  - Create `Enquiry`, `Counter`, and `StudioSettings` Mongoose models.
  - Add `POST /api/enquiries` (server Zod validation + rate limiting + atomic `ENQ-YYYY-####`).
  - Connect `/enquire` to real API (`api.js`), switching off the demo banner once verified.
  - Wire verified studio address, phone/WhatsApp, hours & social links (once supplied by owner!).

---

### **M05 — Authentication, Admin Shell, Customers & Measurements**
- Add `User` model (`scrypt`/`argon2` hashing, `HttpOnly` `SameSite=Lax` cookie session, `POST /api/auth/login`, `logout`, `me`, CORS `credentials: true`).
- Build `AdminLayout.jsx` (Peacock Green × Ivory productivity shell, mobile bottom bar, zero Three.js).
- Build **Enquiry Inbox** (`/admin/enquiries`) with walk-in logging & status updates.
- Build **Customers Directory & Detail** (`/admin/customers`, `/admin/customers/:id`) with phone dedup & soft archive.
- Build **Flexible Template-Driven Measurement System** (`MeasurementTemplate`, `MeasurementProfile`, immutable `MeasurementRevision`, thumb-friendly mobile entry screen, "Copy from Previous", revision diff view).
  - *Prerequisite:* Owner answers template questions (`OPEN_BUSINESS_QUESTIONS.md` §3).

---

### **M06 — Orders, Daily Workroom Board, Order Slip & Tracking Link**
- Add `Order` model (linked to Customer, Enquiry, optional GalleryItem, immutable `MeasurementRevision` snapshot, simple payments ledger, `statusHistory`, `fittingNotes`, optional 2-step combined checklist).
- Build **Today's Studio Overview** (`/admin`), **Orders List & Filters** (`/admin/orders`), **Create Order** (`/admin/orders/new`, pre-fillable from Enquiry), and **Order Detail** (`/admin/orders/:id` with `@media print` slip!).
- Build **Read-Only Customer Tracking Page** (`/track/:token`, hashed token storage, revocable link, zero sensitive leaks).
  - *Prerequisite:* Owner confirms status flow & whether online tracking is wanted.

---

### **M07 — Gallery Manager, Private Uploads & Studio Settings**
- Integrate S3-compatible object storage (e.g., Cloudflare R2 / Cloudinary) with separate `public/gallery/` (auto WebP/AVIF, EXIF-stripped) and `private/orders/` (short-lived signed URLs).
- Build **Gallery & Consent Manager** (`/admin/gallery`) enforcing the server-side consent gate before publishing customer photos.
- Build **Studio Settings** (`/admin/settings`) driving public contact details, measurement templates, confirmed services, and pending Bridal/Custom gallery categories.
- Connect public `/gallery` and `/` Gallery Preview to `GET /api/public/gallery` (with static fallback if DB temporarily degraded).

---

### **M08 — Staff Workroom, Hardening & Production Launch**
- Build **Staff / Tailor Workspace** (`/workroom`, `/workroom/orders/:id`) with strict server-enforced RBAC hiding phones & pricing by default.
- Complete automated backend RBAC/validation tests + full mobile/desktop E2E walkthrough + MongoDB Atlas daily backups + restore test.
- Configure SPA rewrite rules, HTTPS, security headers, logging & error monitoring.
- Owner acceptance testing on real phones in the shop before full rollout.

---

## Dependency Additions (Deferred Until Needed)
- **Zero packages added in M03.**
- Expected lightweight additions in M04–M07: `zod` (in `server/`), `express-rate-limit`, `cookie-parser`, `@aws-sdk/client-s3` + `@aws-sdk/s3-request-presigner` (or Cloudinary SDK), `sharp` (if server-side WebP conversion is used).
