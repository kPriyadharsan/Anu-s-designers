# Data Model, API Boundaries & Technical Architecture Proposal

Designed to extend the **existing M01 Express 5 + Mongoose 9 backend (`server/`)** and **existing M02 React 19 + Vite 8 frontend (`client/`)** cleanly without unnecessary libraries or microservices.

---

## 1. Entity Relationship Diagram — **PROPOSED**

```mermaid
erDiagram
    USER ||--o{ ORDER : "assigned to"
    USER ||--o{ MEASUREMENT_REVISION : "recorded by"
    ENQUIRY ||--o| ORDER : "converts into"
    CUSTOMER ||--o{ ENQUIRY : "may match"
    CUSTOMER ||--o{ ORDER : "places"
    CUSTOMER ||--o{ MEASUREMENT_PROFILE : "owns"
    MEASUREMENT_TEMPLATE ||--o{ MEASUREMENT_PROFILE : "structures"
    MEASUREMENT_PROFILE ||--o{ MEASUREMENT_REVISION : "versions"
    ORDER }o--o| MEASUREMENT_REVISION : "references snapshot"
    ORDER }o--o| GALLERY_ITEM : "references design"
    STUDIO_SETTINGS ||--|| USER : "configured by owner"
```

---

## 2. MongoDB / Mongoose Entities (`server/src/models/`) — **PROPOSED**

| Collection / Model | Key Fields | Indexes & Safety Rules |
| --- | --- | --- |
| **`User`** | `name`, `identifier` (email or normalized phone, unique), `passwordHash`, `role` (`'owner' \| 'staff'`), `permissions` (`{ canViewPhone, canViewPricing, canEditMeasurements, canUploadDraftGallery }`), `isActive`, `lastLoginAt` | Unique `identifier`; never return `passwordHash` in JSON (`select: false`). |
| **`StudioSettings`** *(singleton doc)* | `businessName`, `tagline`, `city`, `address`, `phone`, `whatsapp`, `openingHours`, `socialLinks`, `defaultMeasurementUnit`, `showBalanceOnTrackLink`, `confirmedServices[]`, `publishedGalleryCategories[]`, `updatedBy` | Single document key (`singleton: true`); public safe subset served at `GET /api/public/settings`. |
| **`Enquiry`** | `enquiryNumber` (`ENQ-YYYY-####`, unique), `fullName`, `phone`, `phoneNormalized`, `email?`, `serviceCategory` (`'hand-embroidery' \| 'ladies-tailoring' \| 'general'`), `occasion?`, `requiredDate?`, `designReference?`, `galleryItemId?`, `message`, `source` (`'website' \| 'walk_in' \| 'phone'`), `status` (`'new' \| 'contacted' \| 'converted' \| 'closed'`), `internalNotes[]`, `convertedOrderId?`, `matchedCustomerId?` | Index `{ status: 1, createdAt: -1 }`, `{ phoneNormalized: 1 }`; sanitize inputs, rate-limit `POST /api/enquiries`. |
| **`Customer`** | `fullName`, `phone`, `phoneNormalized` (non-unique index — shared family numbers allowed!), `whatsapp?`, `address?`, `preferences?`, `notes?`, `isArchived`, `archivedAt?`, `createdBy` | Non-unique index `{ phoneNormalized: 1 }`, text index on `fullName` + `phoneNormalized`. **No unique phone constraint and no automatic merging** because family members may share one phone number. Soft archive only by default. |
| **`MeasurementTemplate`** | `name`, `slug` (unique), `defaultUnit` (`'in' \| 'cm'`), `fields[]` (`{ key, label, group?, required, helperText?, order }`), `isActive`, `createdBy` | **Zero unconfirmed garment templates seeded** until owner specifies them! Archiving keeps old revisions readable. |
| **`MeasurementProfile`** | `customerId`, `templateId`, `profileLabel`, `latestRevisionNumber`, `isArchived` | Compound index `{ customerId: 1, templateId: 1 }`. |
| **`MeasurementRevision`** *(immutable)* | `profileId`, `customerId`, `templateId`, `revisionNumber`, `unit`, `values[]` (`{ fieldKey, labelSnapshot, value, note? }`), `source` (`'in_studio' \| 'from_sample_garment' \| 'customer_provided'`), `generalNotes?`, `recordedBy`, `recordedAt` | Unique `{ profileId: 1, revisionNumber: 1 }`; **append-only** (never mutate once linked to an order!). |
| **`Order`** | `orderNumber` (`AD-YYYY-####`, unique), `customerId`, `enquiryId?`, `serviceType` (`'hand-embroidery' \| 'ladies-tailoring' \| 'combined'`), `garmentCategory`, `designReferenceCode?`, `galleryItemId?`, `privateReferenceAssets[]`, `fabricDetails?`, `fabricReceivedAt?`, `measurementRevisionId?`, `specialInstructions?`, `checklist` (`{ embroideryDone, tailoringDone, finalCheckDone }`), `quotationAmount?`, `payments[]` (`{ paymentId, amount, type: 'advance' \| 'balance' \| 'refund', method, paidAt, recordedBy, note? }`), `expectedCompletionDate?`, `actualCompletionDate?`, `assignedStaffId?`, `status` *(10 statuses: `draft`, `awaiting_confirmation`, `confirmed`, `measurements_pending`, `in_progress`, `awaiting_fitting`, `alterations`, `ready_for_collection`, `delivered`, `cancelled`)*, `statusHistory[]`, `fittingNotes[]`, `deliveryMethod?`, `deliveredAt?`, `handoverNote?`, `trackTokenHash?`, `trackEnabled`, `cancelReason?`, `isArchived` | Indexes: `{ status: 1, expectedCompletionDate: 1 }`, `{ customerId: 1, createdAt: -1 }`, `{ assignedStaffId: 1, status: 1 }`, unique sparse `trackTokenHash`; store **SHA-256 hash** of tracking token in DB. Payments are append-only individual ledger entries (never a single mutable paid amount). |
| **`GalleryItem`** | `code` (`AD-HE-01` unique), `title`, `category` (`'hand-embroidery' \| 'ladies-tailoring' \| 'bridal-designs' \| 'custom-designs'`), `serviceKey`, `description`, `altText`, `imageKey` / `imageUrl`, `width`, `height`, `aspectSpan` (`'square' \| 'tall' \| 'wide'`), `featured`, `sortOrder`, `visibility` (`'draft' \| 'published' \| 'hidden'`), `showsIdentifiablePerson`, `customerConsent` (`{ status: 'not_required' \| 'pending' \| 'approved' \| 'declined', note?, recordedAt?, recordedBy? }`), `sourceOrderId?` | Server validation invariant: **reject `visibility: 'published'` if `showsIdentifiablePerson === true && customerConsent.status !== 'approved'`.** |
| **`Counter`** | `_id` (`'enquiry-2026'`, `'order-2026'`), `seq` | Atomic `$inc` prevents duplicate `ENQ-` / `AD-` numbers under concurrent requests. |

---

## 3. Recommended API Boundaries (`server/src/routes/`) — **PROPOSED**

Keep all routes under `/api` matching `server/src/routes/index.js`:

| Group | Endpoints | Auth / Role |
| --- | --- | --- |
| **Health** *(existing)* | `GET /api/health` | Public (**CONFIRMED**) |
| **Public Site** | `GET /api/public/settings`<br>`GET /api/public/gallery`<br>`POST /api/enquiries`<br>`GET /api/track/:token` | Public (rate-limited `POST`, stripped safe DTOs) |
| **Auth** | `POST /api/auth/login`<br>`POST /api/auth/logout`<br>`GET /api/auth/me` | Public login / Authenticated |
| **Admin Dashboard** | `GET /api/admin/dashboard`<br>`GET/POST/PATCH /api/admin/enquiries/:id` (+ `POST .../convert`)<br>`GET/POST/PATCH /api/admin/customers/:id` (+ `POST .../archive`)<br>`GET/POST/PATCH /api/admin/measurement-templates/:id`<br>`GET/POST /api/admin/customers/:id/measurements`<br>`GET/POST/PATCH /api/admin/orders/:id` (+ `status`, `payments`, `fittings`, `track-link`)<br>`GET/POST/PATCH /api/admin/gallery/:id` (+ signed upload)<br>`GET/PATCH /api/admin/settings`<br>`GET/POST/PATCH /api/admin/staff/:id` | `requireAuth` + `requireRole('owner')` |
| **Workroom (Staff)** | `GET /api/workroom/orders`<br>`GET /api/workroom/orders/:id`<br>`PATCH /api/workroom/orders/:id/progress`<br>`POST /api/workroom/orders/:id/fittings`<br>`GET/POST /api/workroom/customers/:id/measurements` *(gated by permission flag)* | `requireAuth` + `requireRole('owner', 'staff')` + assignment check |

> **Frontend Integration:** Reuse existing [client/src/lib/api.js](file:///e:/Anu's%20toiler's%20Shop/client/src/lib/api.js) (adding `credentials: 'include'` once cookie auth lands), React Hook Form, and Zod v4 (fixing the phone digit-count rule and past-date rule during M04!). Share validation rules cleanly (plain JS schemas mirrored on server).

---

## 4. Image Storage Architecture — **PROPOSED**

Do **not** store images as Base64 inside MongoDB documents (bloats queries & backups) and do **not** save user uploads only onto ephemeral container disks!

- **Recommended v1:** Object storage with S3-compatible API (**Cloudflare R2** — zero egress fees, ideal for boutique photos — or **Cloudinary**) with **two strictly separated buckets/prefixes**:
  1. **`public/gallery/`** — Approved public portfolio images, auto-converted to WebP/AVIF (`max 1400px`, EXIF metadata stripped!).
  2. **`private/orders/`** — Customer-supplied fabric/reference photos! **Never publicly readable** — served only through short-lived signed URLs (`5–15 min` expiry) after server verifies Owner/assigned Staff session.
- **Upload flow:** Server checks auth/MIME/size (`<= 8 MB`) → returns pre-signed upload URL (or streams through Multer to storage) → stores `imageKey`, dimensions, and metadata in MongoDB.

---

## 5. Error Handling, Security & Privacy — **PROPOSED**

- **Existing Express base (`server/src/app.js`):** Preserve Helmet, `x-powered-by` disabled, centralized `errorHandler.js` (hide stacks in production), and strict `CLIENT_ORIGIN` CORS allowlist. Flip `credentials: true` only when `HttpOnly` cookie sessions are added.
- **Validation:** Validate **every** request body, query, and `:id` param with Zod on the server (never trust client validation alone).
- **NoSQL Injection & XSS:** Mongoose schema strict typing, reject unexpected `$` operators, escape CSV/print values, render text natively in React (never `dangerouslySetInnerHTML`).
- **Rate Limiting:** `express-rate-limit` on `/api/auth/login` (strict), `/api/enquiries` (prevent spam), and `/api/track/:token`.
- **Auditability:** Append-only `statusHistory[]`, `payments[]`, and `MeasurementRevision` records; never silently overwrite history.
- **Backups:** Automated daily MongoDB Atlas backups + test restore before going live with real customer orders.

---

## 6. Testing Strategy — **PROPOSED**

- **Backend (`node:test` or Vitest + Supertest):** Schema validation, RBAC denial tests (staff cannot see prices/phones or un-assigned orders!), photo consent publishing gate, atomic order-number counters, measurement revision immutability, tracking-token data leakage tests.
- **Frontend (Vitest + Testing Library + headless Chrome CDP QA):** Form validation, login/logout redirect guards, empty/loading/error states, mobile `360/390/430px` overflow & touch-target checks, print-slip CSS check.
- **End-to-End Smoke:** Public enquiry → Owner inbox → Convert to order → Record measurements → Workroom update → Ready → Track link view → Delivered + balance cleared.
