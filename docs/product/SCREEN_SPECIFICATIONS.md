# Screen Specifications — Complete Inventory

Covers all **4 platform areas** with consistent UX contracts: Purpose, Main User, Information, Primary & Secondary Actions, Empty/Loading/Error states, Mobile Layout, and Accessibility.

---

## A. Public Customer Website *(Existing — Status: **CONFIRMED**)*

### A1. `/` — Home
- **Purpose:** Introduce Anu's Designers, showcase visual craft, highlight the 2 confirmed services, preview real work, and guide toward enquiry.
- **Main User:** First-time & returning visitors.
- **Main Information:** 3D silk saree hero, brand intro, Hand Embroidery & Ladies Tailoring bands, Services preview, 3-card Gallery preview, brand statement, Enquiry CTA, Footer.
- **Primary Action:** Explore work (`/gallery`) / Ask about a design (`/enquire`).
- **Secondary Actions:** View `/craft`, `/services`, open gallery lightbox.
- **States:** Static 3D hero for `prefers-reduced-motion`; `saree-cutout.webp` fallback if WebGL fails; lazy shimmer placeholder for below-the-fold images.
- **Mobile & A11y:** Brand title in upper viewport (`360px`–`1440px`), zero-collision corner cards in Scene 04, keyboard skip link, semantic landmarks. *(Known improvement: mix 1 Ladies Tailoring photo into featured gallery preview; pause 3D `rAF` off-screen.)*

### A2. `/craft` — Our Craft
- **Purpose:** Explain Hand Embroidery Works & Ladies Tailoring in simple visual chapters.
- **Main User:** Visitors wanting confidence in finishing quality.
- **Main Information:** Neutral-scrim hero, simple approach intro, Embroidery chapter, Tailoring chapter, close-up detail plates, 3-step process.
- **Primary Action:** Ask about Embroidery / Tailoring (`/enquire?service=...`).
- **Secondary Actions:** Jump to `/enquire` CTA.
- **States / Mobile / A11y:** Scroll reveals honour reduced motion; single-column mobile stack; neutral scrim preserves original photo colour. *(Known improvement: replace duplicate `pinkBackVine` plate.)*

### A3. `/services` — Services
- **Purpose:** Clarify the 2 confirmed disciplines and separate unconfirmed options honestly.
- **Main User:** Visitors deciding what to enquire about.
- **Main Information:** Anchor buttons, Embroidery & Tailoring bands (topics you can ask about, no fabricated prices), Pending Confirmation list.
- **Primary Action:** `Ask About Embroidery` / `Ask About Tailoring`.
- **Secondary Actions:** Jump anchors (`#hand-embroidery`, `#ladies-tailoring`).
- **States / Mobile / A11y:** Clean semantic lists, high-contrast peacock buttons, `>= 48px` tap height.

### A4. `/gallery` — Gallery
- **Purpose:** Let customers browse real work, filter by confirmed discipline, inspect full-screen, and ask using a photo code.
- **Main User:** Visitors choosing design inspiration.
- **Main Information:** Category tabs (`All Work`, `Hand Embroidery`, `Ladies Tailoring`, pending `Bridal`/`Custom`), 11 real photos with IDs (`AD-HE-xx`, `AD-LT-xx`), lightbox.
- **Primary Action:** Tap photo to open lightbox → `Ask About This Design`.
- **Secondary Actions:** Filter tabs, inline `Ask About This` link, ArrowLeft/ArrowRight/Escape.
- **States:** Pending category card explaining Bridal/Custom are not open yet; broken-image architectural fallback card.
- **Mobile & A11y:** Wrapping filter tabs with active diamond + `2px` underline + `aria-selected`. *(Known improvement: add focus move, Tab trap & focus restoration to `GalleryLightbox`.)*

### A5. `/enquire` — Enquire
- **Purpose:** Capture customer tailoring/embroidery enquiries with optional gallery photo code.
- **Main User:** Prospective & returning customers.
- **Main Information:** Preview banner *(switches to live notice once M03 connects backend)*, Service select, Name, Phone, optional Email/Photo Code/Occasion/Date, Message, Studio Contact sidebar.
- **Primary Action:** Submit enquiry (`POST /api/enquiries` once live).
- **Secondary Actions:** Occasion chips (`aria-pressed`), remove linked gallery reference, go back to `/gallery`.
- **States:** Inline validation (`role="alert"` + `AlertCircle` icon + wine border), submitting spinner + disabled button, confirmation receipt with ID, network error banner keeping user inputs intact.
- **Mobile & A11y:** Single-column fields on mobile, linked `<label htmlFor>`, `autoComplete`, focus ring. *(Known improvements: require ≥7 real digits in phone, reject past dates, print full service label on receipt.)*

### A6. `*` — Not Found
- **Purpose:** Friendly recovery for broken URLs. **Primary Action:** Go Back Home (`/`).

---

## B. Owner / Admin Dashboard *(All **PROPOSED**)*

### B0. `/login` — Sign In
- **Purpose:** Authenticate Owner or Staff into `/admin` or `/workroom`.
- **Main Information:** Email/phone login ID, password input with Show/Hide toggle, plain error copy.
- **Primary Action:** Sign In.
- **Secondary Actions:** Back to Public Site (`/`).
- **States:** Loading button while authenticating; generic invalid-credentials alert (never reveals whether email exists); rate-limit cooldown message.
- **Mobile / A11y:** Centered single card (`max-w-[26rem]`), `autoComplete="username"` / `"current-password"`, high contrast, focus management.

### B1. `/admin` — Today's Studio Overview
- **Purpose:** Beginner-friendly morning dashboard answering "What needs my attention right now?"
- **Main User:** Owner.
- **Main Information:** 4 compact summary counters (**New Enquiries**, **Overdue**, **Due in 3 Days**, **Ready for Collection**), "Needs Attention" list (overdue + measurements pending + awaiting fitting), "Active Workroom" snapshot split by Hand Embroidery vs Ladies Tailoring.
- **Primary Action:** `+ New Order` (peacock primary button).
- **Secondary Actions:** Open any enquiry/order row, jump to `/admin/enquiries`, `/admin/orders`, `/admin/customers`.
- **States:** Friendly empty state ("Nothing overdue today — all caught up!"); skeleton card placeholders; retry banner if API fails.
- **Mobile / A11y:** 2×2 counter grid above stacked action lists; every counter links to the matching filtered list; icons + text labels accompany colour badges.

### B2. `/admin/enquiries` — Enquiry Inbox
- **Purpose:** Review, contact, log walk-ins, and convert website enquiries without losing leads.
- **Main User:** Owner.
- **Main Information:** Filter pills (`New`, `Contacted`, `Converted`, `Closed`, `All`), enquiry cards showing Enquiry ID, Name, Phone (tap-to-call / WhatsApp link once configured), Service, Linked Gallery Code thumbnail, Event Date, Message snippet.
- **Primary Action:** `Convert to Order` (pre-fills `/admin/orders/new?enquiryId=...`).
- **Secondary Actions:** `+ Log Walk-In Enquiry`, `Mark Contacted`, `Close`, add internal follow-up note.
- **States:** "No new enquiries right now" empty state with `+ Log Walk-In`; skeleton list; inline error toast on failed status change (rolls back cleanly).
- **Mobile / A11y:** Full-width stacked cards on mobile; table layout optional on desktop (`≥ 1024px`); `aria-live` status feedback.

### B3. `/admin/customers` — Customers Directory
- **Purpose:** Fast lookup by name or phone number (allowing multiple family profiles to share one phone number — no unique phone constraint or auto-merge).
- **Main User:** Owner.
- **Main Information:** Sticky search bar (name or phone digits), list showing Name, Phone, Total Orders, Active Order count, Last Measured Date.
- **Primary Action:** `+ Add Customer`.
- **Secondary Actions:** Tap customer to open `/admin/customers/:id`, clear search.
- **States:** "No customer matches '{query}'" with one-tap `Add '{query}' as New Customer`; loading skeleton; error retry.
- **Mobile / A11y:** Search input `>= 48px`, `type="search"`, debounce `250ms`, accessible empty states.

### B4. `/admin/customers/:id` — Customer Detail
- **Purpose:** Single source of truth for one customer — contact info, preferences, measurement profiles, and orders.
- **Main User:** Owner.
- **Main Information:** Contact header (call/WhatsApp), Style Preferences & Notes, Measurement Profiles grouped by template (latest revision summary + `View History` / `Update`), Order History list with status badges, Archive button.
- **Primary Action:** `+ New Order for Customer`.
- **Secondary Actions:** `Record Measurements`, `Edit Contact`, `Archive Customer` (with confirm modal).
- **States:** Friendly inline prompts if zero measurements or zero orders yet; 404 screen if invalid ID; retry on error.
- **Mobile / A11y:** Tabbed or stacked clean sections (`Overview`, `Measurements`, `Orders`); confirmation dialog traps focus before archiving.

### B5. `/admin/customers/:id/measure` — Record / Edit Measurements
- **Purpose:** Fast, error-free thumb-friendly measurement entry on phone or tablet.
- **Main User:** Owner (or Staff if permitted).
- **Main Information:** Sticky header (Customer Name, Template picker, `in`/`cm` toggle, `Copy from Previous`), grouped numeric fields (`inputMode="decimal"`), `source` selector (`In Studio` / `From Sample Garment` / `Customer Provided`), General Fit Notes, Revision History toggle showing diff from previous revision.
- **Primary Action:** `Save Revision #{n}`.
- **Secondary Actions:** `Copy from Previous`, `Switch Template`, `Discard Draft`.
- **States:** Prompts to configure templates in Settings if none exist; warns before leaving with unsaved changes; offers local draft recovery if interrupted; clear unit & numeric validation.
- **Mobile / A11y:** Single-column `48px` rows on mobile, 2-column grouped grid on tablet; explicit `<label>` + unit suffix inside every input; diff view uses text (`+0.5 in`), never colour alone.

### B6. `/admin/orders` — Orders & Workroom Board
- **Purpose:** Manage active orders clearly without spreadsheet clutter.
- **Main User:** Owner.
- **Main Information:** Filter chips (`All Active`, `Overdue`, `New`, `Measurements Pending`, `In Progress`, `Awaiting Fitting`, `Alterations`, `Ready`, `Delivered`), search by Order # / Customer / Phone, toggle between **List View** (mobile default) and **Compact Status Columns** (desktop optional — no mandatory drag-and-drop!).
- **Primary Action:** `+ New Order`.
- **Secondary Actions:** Quick filter chips, tap card to open `/admin/orders/:id`.
- **States:** Filter-specific empty states; loading skeleton; error retry.
- **Mobile / A11y:** Clear status badges combining **icon + text label**; overdue badge in `#702B3A` wine with clock/alert icon.

### B7. `/admin/orders/new` — Create Order
- **Purpose:** Turn an enquiry or walk-in into a clean tracked order in under 60 seconds.
- **Main User:** Owner.
- **Main Information:** Guided 4-group form: (1) Customer lookup/create, (2) Service (`Hand Embroidery`, `Ladies Tailoring`, `Combined`) + Garment category + Gallery Ref / Private photo upload + Fabric details & received date, (3) Link Measurement Revision *(or mark `Measurements Pending`)*, (4) Optional Quotation, Advance paid, Expected Completion Date, Assign Staff, Special Instructions.
- **Primary Action:** `Create Order`.
- **Secondary Actions:** `Save as Draft`, Cancel.
- **States:** Pre-fills seamlessly from `?enquiryId=...` or `?customerId=...`; validates required fields inline; disabled submit while saving; error banner preserves form values.
- **Mobile / A11y:** Vertical single-column mobile flow, grouped white cards on ivory ground, keyboard-navigable lookup.

### B8. `/admin/orders/:id` — Order Detail, Progress & Slip
- **Purpose:** Manage everything about one order from start to handover.
- **Main User:** Owner.
- **Main Information:** Order header (`AD-YYYY-####`, Status control, Overdue flag), Work Scope & Materials checklist (for `combined` orders: Embroidery done / Tailoring done / Final check), Linked Measurement Snapshot *(read-only snapshot so editing customer profile never mutates old orders!)*, Reference & Private Photos, Payments Ledger (Quotation, Advance, Balance computed live, `+ Record Payment`), Fitting & Alteration Notes log, Status History timeline, Shareable Tracking Link control *(toggle on/off + copy link)*, Print Order Slip button.
- **Primary Action:** Next logical status button (e.g., `Move to Work in Progress`, `Mark Ready for Collection`, `Mark Delivered`).
- **Secondary Actions:** `Print Slip`, `Record Payment`, `Log Fitting`, `Assign Staff`, `Cancel Order` (requires reason).
- **States:** Clear empty hints for zero payments/notes; confirm modal for cancel or disabling tracking link; print-optimized CSS hiding sidebar/buttons.
- **Mobile / A11y:** Sticky bottom primary action bar on mobile; crisp `tabular-nums` on money; semantic `<dl>` and timeline list.

### B9. `/admin/gallery` — Gallery & Portfolio Manager
- **Purpose:** Upload new work photos, assign codes, feature homepage items, and enforce customer photo consent.
- **Main User:** Owner.
- **Main Information:** Grid of all gallery records (`Published`, `Draft`, `Hidden`, `Pending Consent`), photo upload dropzone/camera picker, Code, Category (`Hand Embroidery`, `Ladies Tailoring`), Title, Description, `Featured on Home` toggle, `Shows Identifiable Person` + nested **`customerConsent`** (`status`: `not_required` | `pending` | `approved` | `declined`, `note?`, `recordedAt?`, `recordedBy?`).
- **Primary Action:** `+ Upload Design Photo`.
- **Secondary Actions:** Edit metadata, Toggle Featured, Archive/Hide, Reorder featured slots.
- **States:** Server & UI block publishing if `showsIdentifiablePerson` is checked and `customerConsent.status !== 'approved'`; image upload progress bar; upload error message with retry; empty state.
- **Mobile / A11y:** Supports phone camera upload (`accept="image/*"`), mandatory alt-text input before publishing!

### B10. `/admin/settings` — Templates, Services, Staff & Studio Info
- **Purpose:** Configure studio basics cleanly in one place without touching code.
- **Main User:** Owner.
- **Main Information:** 4 clean tabs:
  1. **Studio Info** — Confirmed address, phone, WhatsApp, opening hours, social links (drives public site & order slips!)
  2. **Measurement Templates** — Create/edit/archive flexible garment templates & ordered fields
  3. **Services & Categories** — Toggle confirmed sub-services & Bridal/Custom gallery tabs once owner approves
  4. **Staff Accounts** — Invite/add, toggle visibility flags (phone/pricing), deactivate staff
- **Primary Action:** `Save Changes`.
- **Secondary Actions:** `+ New Template`, `+ Add Staff Member`.
- **States:** Unsaved-changes guard; explicit confirmation before deactivating a staff member or archiving a template; honest "Pending confirmation" badge on blank studio fields.
- **Mobile / A11y:** Horizontal scrollable tab strip on mobile; clear form feedback.

---

## C. Staff / Tailor Workspace *(All **PROPOSED**)*

### C1. `/workroom` — My Assigned Jobs
- **Purpose:** Calm, zero-distraction daily queue for tailors & embroiderers.
- **Main User:** Staff / Tailor.
- **Main Information:** Filter tabs (`Due Soon`, `In Progress`, `Alterations`, `Done Recently`), cards showing Order #, Garment Category, Service Type, Due Date, Overdue badge, Embroidery/Tailoring checklist progress *(NO phone numbers, NO pricing by default!)*.
- **Primary Action:** Open job card (`/workroom/orders/:id`).
- **States:** "No jobs assigned right now — check back with the studio owner."
- **Mobile / A11y:** Large single-column thumb cards, `>= 48px` tap targets, bold readable dates.

### C2. `/workroom/orders/:id` — Job Detail & Progress
- **Purpose:** Let staff read exact instructions, measurements, and mark progress without navigating admin clutter.
- **Main User:** Staff / Tailor.
- **Main Information:** Work Scope & Special Instructions, Fabric details, Reference photos, Linked read-only Measurement Revision, Work checklist ticks, Fitting/Alteration notes, Quick status update buttons (`Start Work`, `Ready for Fitting`, `Alteration Done`).
- **Primary Action:** Toggle checklist / Update progress note.
- **Secondary Actions:** View customer measurement history *(if allowed)*.
- **States:** Prevents invalid status jumps; clear toast confirmation; retry if offline/spotty shop Wi-Fi.
- **Mobile / A11y:** High-contrast readable measurement numbers (`tabular-nums`, `>= 18px` font size for quick tape-check reading!).

### C3. `/workroom/customers/:id/measure` — Staff Measurement View/Entry
- Same clean mobile layout as `B5`, scoped strictly to customers with an order assigned to this staff member (and read-only unless owner enables staff editing).

---

## D. Customer Order Experience *(**PROPOSED**)*

### D1. `/track/:token` — Private Order Status Page
- **Purpose:** Let customers check progress anytime via a private link — zero login, zero app install, zero leaked personal data.
- **Main User:** Customer holding the shared link.
- **Main Information:** Brand mark, Order Number (`AD-YYYY-####`), Garment/Service summary, Friendly horizontal/vertical milestone stepper (`Confirmed → Measurements → In Progress → Fitting → Ready → Collected`), Expected Completion Date, optional simple balance summary *(only if owner enables `showBalanceOnTrackLink`)*, confirmed studio contact info once supplied.
- **Primary Action:** Contact Studio *(shown only once phone/WhatsApp is verified)*.
- **States:** Friendly "Link unavailable or expired" screen for invalid/revoked tokens; calm loading card; error retry.
- **Mobile / A11y:** Crisp single-column vertical stepper on phones; `noindex, nofollow`; never displays full phone, address, staff names, or internal notes.
