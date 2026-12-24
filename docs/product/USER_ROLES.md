# User Roles, Permissions & Simplicity Recommendation

## 1. Recommended Architecture: One Unified Platform — **PROPOSED**

Do **not** build three separate apps or three separate repositories. A single React frontend (`client/`) and a single Express + MongoDB backend (`server/`) easily serves all roles through clean route boundaries and server-enforced Role-Based Access Control (RBAC):

- **Public Customer Website (`/`, `/craft`, `/services`, `/gallery`, `/enquire`)** — No login required. **CONFIRMED**
- **Customer Order Tracking (`/track/:token`)** — No account required; unguessable read-only link shared by the studio per order. **PROPOSED**
- **Owner / Admin Dashboard (`/admin/**`)** — Authenticated login (`role: 'owner'`). **PROPOSED**
- **Staff / Tailor Workspace (`/workroom/**`)** — Authenticated login (`role: 'staff'`), mobile-first stripped-down view of assigned work only. **PROPOSED**

> **Why this is the simplest reliable setup:** One codebase, one deploy, one design system, zero customer password-reset headaches, and zero risk of staff accidentally touching pricing or customer contact databases.

---

## 2. Role Definitions

| Role | Who | Needs Login? | Primary Goal | Status |
| --- | --- | :---: | --- | --- |
| **Owner / Administrator** | Studio owner (and optionally a trusted manager) | Yes | Run enquiries, customers, measurements, orders, pricing, staff assignments, gallery & settings | **PROPOSED** |
| **Staff / Tailor** | Tailors & embroidery artisans | Optional / Yes (per-person or shared tablet login — confirm with owner) | See assigned workroom jobs, view measurements & fabric notes, log progress & fitting notes | **PROPOSED** |
| **Customer** | Public visitors & paying clients | No (token link for order tracking only) | Browse work, submit enquiries, optionally check order status without creating an account | **PROPOSED** |

---

## 3. Permission Matrix (Server-Enforced RBAC) — **PROPOSED**

| Resource / Action | Owner / Admin | Staff / Tailor | Customer (Public / Token) |
| --- | :---: | :---: | :---: |
| **Public pages & published gallery** | View | View | View |
| **Submit enquiry (`/enquire`)** | Create / Manual add | — | Create |
| **View / respond to enquiries** | Full CRUD (archive) | — | — *(own confirmation only)* |
| **Customer profiles (full contact info)** | Full CRUD (archive) | View **first name / order ref only** *(hide full phone & address by default)* | — |
| **Measurement templates** | Create / Edit / Archive | View | — |
| **Measurement profiles & revisions** | Create / Edit (new rev) / View | View + Create new revision *(if allowed by owner)* | — |
| **Orders — view** | All orders | **Assigned orders only** *(configurable)* | Own order via `/track/:token` *(safe status fields only)* |
| **Orders — create / edit scope / cancel** | Yes | — | — |
| **Orders — update work progress & fitting notes** | Yes | Yes (assigned orders only) | — |
| **Quotation, advance, payments & balance** | Full view & record | **Hidden** *(unless owner explicitly grants)* | Own summary on slip / optional track view |
| **Gallery & portfolio uploads** | Full CRUD + publish | Upload draft *(optional, confirm)* | — |
| **Publish customer photos (consent gate)** | Yes *(requires consent flag)* | — | — |
| **Staff accounts & studio settings** | Full CRUD | — | — |
| **Hard delete records** | **Prefer soft archive** (Owner-only purge if privacy request) | Never | Never |

---

## 4. Security & Privacy Rules — **PROPOSED**

- **Never trust frontend-only hiding:** Every `/api/admin/*` and `/api/workroom/*` endpoint checks a verified session + role + resource ownership on the Express server.
- **Session mechanism:** `HttpOnly`, `Secure` (production), `SameSite=Lax` cookie session backed by short-lived JWT or server-side session token (update CORS in `server/src/app.js` when enabling credentials — note `credentials: false` today!).
- **Password hashing:** `scrypt` / `argon2` / `bcrypt` (zero plaintext passwords).
- **Rate limiting & brute-force protection:** Strict limits on `POST /api/auth/login` and `POST /api/enquiries`.
- **Tokenized tracking safety:** `/track/:token` uses `crypto.randomBytes(24).toString('base64url')` (high entropy, revocable) and **never** exposes full phone numbers, full addresses, internal staff notes, or other customers' records!
- **Soft-delete / archive by default:** Archiving preserves order and measurement history and prevents accidental taps from wiping studio records.
- **Customer erasure / privacy requests:** Provide an owner workflow to remove personal details and delete private photos if a customer asks.

---

## 5. Questions for Owner — **NEEDS OWNER CONFIRMATION**
1. How many staff/tailors will actually use the tool on day one? *(If just the owner initially, build `/admin` first and turn on `/workroom` in Phase 2!)*
2. Should staff see customer phone numbers and order prices, or keep those owner-only?
3. Can staff record new measurement revisions, or only view owner-recorded ones?
4. Do you want customers to have a shareable order-tracking link (`/track/:token`), or keep all updates via WhatsApp/calls?
