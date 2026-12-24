# Order Management & Lifecycle Specification

> All statuses, codes, and payment fields below are **PROPOSED** patterns for a tailoring studio. Confirm exact naming and rules with the owner before locking validation logic.

---

## 1. Proposed Order Number Format — **PROPOSED**

- **Enquiries:** `ENQ-YYYY-####` (e.g., `ENQ-2026-0042`)
- **Orders:** `AD-YYYY-####` (e.g., `AD-2026-0108`)
- Sequential, human-readable, easy to read aloud over the phone or write on a fabric tag/slip.

---

## 2. Proposed Order Lifecycle — 10 Statuses

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> awaiting_confirmation : Share quote / scope
    awaiting_confirmation --> confirmed : Customer confirms
    awaiting_confirmation --> cancelled : Declined
    confirmed --> measurements_pending : Needs new/verified measurements
    confirmed --> in_progress : Measurements ready + work started
    measurements_pending --> in_progress : Measurements recorded
    in_progress --> awaiting_fitting : Trial fitting scheduled
    in_progress --> ready_for_collection : No fitting needed
    awaiting_fitting --> alterations : Adjustments needed
    awaiting_fitting --> ready_for_collection : Fit approved
    alterations --> awaiting_fitting : Re-check fitting
    alterations --> ready_for_collection : Final check passed
    ready_for_collection --> delivered : Handed over & balance settled
    draft --> cancelled
    confirmed --> cancelled
    measurements_pending --> cancelled
    delivered --> [*]
    cancelled --> [*]
```

| Status Key | Plain-English Label | Meaning | Allowed Next | Status |
| --- | --- | --- | --- | --- |
| `draft` | Draft | Order started by owner, details incomplete | `awaiting_confirmation`, `cancelled` | **PROPOSED** |
| `awaiting_confirmation` | Awaiting Confirmation | Quote/timeline shared; waiting for customer yes | `confirmed`, `cancelled` | **PROPOSED** |
| `confirmed` | New / Confirmed | Approved by customer; queued for workroom | `measurements_pending`, `in_progress`, `cancelled` | **PROPOSED** |
| `measurements_pending` | Measurements Pending | Blocked until measurements are recorded/confirmed | `in_progress`, `cancelled` | **PROPOSED** |
| `in_progress` | Work in Progress | Embroidery, cutting, or stitching underway | `awaiting_fitting`, `ready_for_collection` | **PROPOSED** |
| `awaiting_fitting` | Awaiting Fitting | Garment ready for customer trial | `alterations`, `ready_for_collection` | **PROPOSED** |
| `alterations` | Alterations | Adjustments logged after fitting | `awaiting_fitting`, `ready_for_collection` | **PROPOSED** |
| `ready_for_collection` | Ready for Collection | Passed final check; ready to notify customer | `delivered` | **PROPOSED** |
| `delivered` | Delivered | Handed over to customer | *(terminal)* | **PROPOSED** |
| `cancelled` | Cancelled | Stopped before completion (reason recorded) | *(terminal)* | **PROPOSED** |

### Computed Flags (Never Stored as Conflicting Statuses)
- **Overdue:** `status` not in `['delivered', 'cancelled']` AND `expectedCompletionDate < today` **PROPOSED**
- **Due Soon:** `status` not in `['delivered', 'cancelled']` AND `expectedCompletionDate` is within next 3 days **PROPOSED**
- **Balance Due:** `balanceAmount = max(0, totalQuotation - totalPaid)` **PROPOSED**

> **Owner check:** If the studio prefers a shorter 5-status flow (e.g., `New → In Progress → Fitting/Alteration → Ready → Delivered`), collapse unused states via configuration during M04/M05. **NEEDS OWNER CONFIRMATION**

---

## 3. Order Record Fields

| Group | Field | Required | Notes | Status |
| --- | --- | :---: | --- | --- |
| Identity | `orderNumber` | Yes | Auto-generated `AD-YYYY-####` | **PROPOSED** |
| Customer | `customerId` | Yes | Links to Customer record (one customer → many orders) | **PROPOSED** |
| Source | `enquiryId` | No | Set automatically when converted from `/admin/enquiries` | **PROPOSED** |
| Work Scope | `serviceType` | Yes | `hand-embroidery`, `ladies-tailoring`, or `combined` | **CONFIRMED** disciplines; `combined` **PROPOSED** |
| Work Scope | `garmentCategory` | Yes | Free text or owner-confirmed list (never pre-assumed!) | **NEEDS OWNER CONFIRMATION** |
| Design Ref | `galleryItemId` / `designReferenceCode` | No | Links to portfolio photo code (e.g., `AD-HE-01`) | **PROPOSED** |
| Design Ref | `privateReferenceImages[]` | No | Customer-provided fabric/design inspiration photos (strictly private!) | **PROPOSED** |
| Materials | `fabricDetails` | No | Fabric colour, type, saree match notes, lining/extras brought by customer | **PROPOSED** |
| Materials | `fabricReceivedAt` | No | Date customer handed over the fabric (huge source of shop disputes!) | **PROPOSED** |
| Measurements | `measurementRevisionId` | No | Immutable snapshot link to exact revision used | **PROPOSED** |
| Instructions | `specialInstructions` | No | Neckline, sleeve, closure, bead/thread colour notes | **PROPOSED** |
| Pricing | `quotationAmount` | No | Agreed total (INR, integer/paise — never fabricated online!) | **PROPOSED** |
| Pricing | `payments[]` | No | Append-only auditable ledger entries (never overwrite prior payments): `{ paymentId, amount, method, type: 'advance' \| 'balance' \| 'refund', paidAt, recordedBy, note? }`. Corrections use a new reversal/`refund` entry. | **PROPOSED** |
| Pricing | `balanceAmount` *(computed)* | — | `quotationAmount - sum(advance + balance) + sum(refund)` | **PROPOSED** |
| Schedule | `expectedCompletionDate` | No | Promised ready date (drives Overdue / Due Soon!) | **PROPOSED** |
| Schedule | `actualCompletionDate` | No | Auto-set when moved to `ready_for_collection` or `delivered` | **PROPOSED** |
| Assignment | `assignedStaffId` | No | Optional link to Tailor/Staff user | **PROPOSED** |
| Progress | `statusHistory[]` | Yes | Append-only audit log: `{ from, to, changedBy, changedAt, note }` | **PROPOSED** |
| Fitting | `fittingNotes[]` | No | `{ loggedAt, result: 'approved'|'needs_alteration', note, loggedBy }` | **PROPOSED** |
| Handover | `deliveryMethod` | No | `studio_pickup` | `delivery` | **NEEDS OWNER CONFIRMATION** |
| Handover | `deliveredAt`, `handoverNote` | No | Who collected it, final checks complete | **PROPOSED** |
| Privacy | `customerTrackToken` | No | Random unguessable token for read-only `/track/:token` page | **PROPOSED** |

---

## 4. Handling Combined Tailoring + Hand Embroidery Orders

Many real orders need **both** hand embroidery (e.g., on sleeve/neck fabric) **and** tailoring (stitching the garment). Rather than forcing two separate order numbers, support one order with `serviceType: 'combined'` and an optional simple **2-step checklist** inside the order:
- `[ ] Hand Embroidery completed` (optional assignee + note)
- `[ ] Stitching / Tailoring completed` (optional assignee + note)
- `[ ] Final check & ready`

Simple, honest, and zero ERP complexity. **PROPOSED** (confirm whether owner prefers one combined order or separate jobs). **NEEDS OWNER CONFIRMATION**

---

## 5. Printing / Sharing an Order Slip — **PROPOSED**

A clean print-CSS / PDF-friendly summary (`@media print`) accessible from `/admin/orders/:id` showing:
- Anu's Designers logo & confirmed Salem contact info (once provided)
- Order Number, Date, Expected Completion Date
- Customer Name & Masked/Full Phone
- Work summary & Fabric received check
- Quotation, Advance paid, Balance due *(hidden if owner leaves pricing blank)*
- Optional QR/link to `/track/:token` *(only if customer tracking is enabled by owner)*
