# Business Workflow — End-to-End Studio Operations

This document models the practical daily workflows for a ladies-tailoring and hand-embroidery studio. Every step is explicitly marked because actual shop habits must be confirmed with the owner before building automation.

---

## 1. High-Level Operational Loop

```mermaid
flowchart LR
    A["Public Discovery<br/>(Website / Walk-in / Referral)"] --> B["Enquiry Capture<br/>(/enquire or Manual Entry)"]
    B --> C["Consultation &<br/>Requirement Review"]
    C --> D["Measurements<br/>(Profile / Revision)"]
    D --> E["Quotation &<br/>Advance Confirmed"]
    E --> F["Order Created<br/>(AD-YYYY-####)"]
    F --> G["Workroom Execution<br/>(Embroidery / Tailoring)"]
    G --> H{"Fitting /<br/>Alteration?"}
    H -->|Yes| I["Fitting &<br/>Alteration Loop"]
    I --> G
    H -->|No| J["Ready for<br/>Collection"]
    J --> K["Final Balance &<br/>Handover"]
    K --> L{"Portfolio Photo<br/>Permission?"}
    L -->|Yes| M["Optional Gallery<br/>Publish"]
    L -->|No| N["Keep Private"]
```

- Website discovery & enquiry form UI exist today. **CONFIRMED**
- Consultation, measurement, quotation, order, workroom, fitting, delivery, and photo-consent workflows below are **PROPOSED** until confirmed with the owner.

---

## 2. Core Studio Workflows

### A. Enquiry Intake Workflow — **PROPOSED**
1. Customer discovers Anu's Designers online (browsing `/`, `/craft`, `/services`, `/gallery`) or walks in / messages on WhatsApp (once verified).
2. Website visitor submits `/enquire` (optionally carrying `?ref=AD-HE-01&service=hand-embroidery`). Walk-in or phone enquiries are logged quickly by the owner on `/admin/enquiries`.
3. System saves the enquiry with status `new`, generates an enquiry reference (e.g., `ENQ-2026-0042`), and shows a clear confirmation message.
4. Owner reviews the enquiry, contacts the customer, discusses fabric/design/timing, and updates status:
   - `new` → `contacted` → `converted_to_order`
   - or `closed` (declined, no response, or timing unavailable)
5. Converting an enquiry pre-fills a new customer profile (if not matched by phone) and drafts an order carrying the linked design reference and notes — zero double-typing.

**Rule to confirm:** Should the owner receive email/WhatsApp alerts for new enquiries, or check the dashboard? **NEEDS OWNER CONFIRMATION**

---

### B. Customer Profile Workflow — **PROPOSED**
- **Lookup by phone number (no unique constraint, no auto-merge):** Searching by phone suggests matching records to reduce accidental duplicates, while still allowing separate customer profiles when family members share one phone number. **PROPOSED**
- Minimum fields to start fast:
  - Full name *(required)*
  - Phone number *(required, normalized digits for lookup)*
  - Optional WhatsApp number *(toggle: "Same as phone")*
  - Optional address / delivery area *(only if delivery or doorstep pickup is ever offered)*
  - Style preferences & general notes *(e.g., prefers loose sleeve fit, dislikes deep backs — free text)*
- Everything related lives under one customer record: **Measurement history**, **Orders history**, **Enquiries**, and **Private reference sketches/photos**.
- **Privacy rule:** Do not collect government IDs, dates of birth, or unnecessary sensitive data. **PROPOSED**

---

### C. Workroom Daily Flow — **PROPOSED**

The owner opens `/admin` (or staff opens `/workroom`) each morning and immediately answers four questions:

1. **What is overdue or due soon?** (Orders past `expectedCompletionDate` or due within the next 3 days)
2. **What is blocked?** (Orders waiting on `measurements_pending`, customer confirmation, or customer fabric drop-off)
3. **What is active on the tables today?** (`in_progress` split by Hand Embroidery vs Ladies Tailoring)
4. **Who needs a call today?** (`awaiting_fitting`, `ready_for_collection`, or `new` enquiries not yet contacted)

Suggested daily workroom board buckets:

| Bucket | Meaning | Primary Next Action | Status |
| --- | --- | --- | --- |
| **New Orders** | Newly confirmed orders not yet assigned/started | Assign staff & confirm fabric received | **PROPOSED** |
| **Awaiting Confirmation** | Draft order / quotation shared, awaiting customer yes | Mark Confirmed or Close | **PROPOSED** |
| **Measurements Pending** | Order confirmed, measurements not yet recorded or outdated | Record / link measurement profile | **PROPOSED** |
| **Work in Progress** | Actively being embroidered, cut, or stitched | Update progress note / mark next stage | **PROPOSED** |
| **Awaiting Fitting** | Garment ready for trial fitting | Log fitting result (`Approved` or `Needs Alteration`) | **PROPOSED** |
| **Alterations** | Changes requested after fitting | Complete alteration & return to Ready | **PROPOSED** |
| **Ready for Collection** | Finished & quality-checked, customer to pick up | Notify customer / record handover & balance | **PROPOSED** |
| **Delivered** | Handed over to customer (archived from active board) | Optional: request photo permission | **PROPOSED** |
| **Cancelled** | Stopped before completion (reason logged, off active board) | Retain record for history | **PROPOSED** |
| **Overdue** *(computed flag, not a separate status)* | Any non-delivered, non-cancelled order with `expectedCompletionDate < today` | Escalate / update customer on new date | **PROPOSED** |

*(The underlying order model uses the 10-status lifecycle documented in `ORDER_MANAGEMENT.md`: `draft`, `awaiting_confirmation`, `confirmed`, `measurements_pending`, `in_progress`, `awaiting_fitting`, `alterations`, `ready_for_collection`, `delivered`, `cancelled`.)*

---

### D. Gallery & Design Portfolio Workflow — **PROPOSED**
1. Owner uploads finished garment photo directly from phone or computer in `/admin/gallery`.
2. Assigns:
   - Reference code (e.g., `AD-HE-08` or `AD-LT-05`)
   - Discipline (`Hand Embroidery` or `Ladies Tailoring`; additional categories locked until confirmed)
   - Plain-English title & short description
   - **Visibility toggle:** `draft` / `published` / `hidden`
   - **Featured flag:** marks up to 3–4 items for homepage preview (should mix Embroidery + Tailoring!)
   - **Privacy & Consent Record (mandatory before publishing if customer garment or person appears):**
     - `showsIdentifiablePerson` checkbox
     - Nested `customerConsent`:
       - `status`: `'not_required'` | `'pending'` | `'approved'` | `'declined'`
       - `note?`, `recordedAt?`, `recordedBy?`
3. Server enforces the rule: **no item with `showsIdentifiablePerson === true` and `customerConsent.status !== 'approved'` can be set to `published`.** **PROPOSED**

**Note:** Existing 11 photos follow this exact discipline — `plum-scalloped-back.jpg` and `wine-beaded-gown.jpg` must stay flagged until permission is confirmed. **NEEDS OWNER CONFIRMATION**

---

## 3. Manual vs Digital Reality Check

Tailoring shops often work fast with chalk, paper slips, and WhatsApp voice notes. For the system to succeed:
- Every key action must work in **≤ 3 taps on a phone**. **PROPOSED**
- Customers must **never be forced** to create an account or download an app just to enquire or check order status. **PROPOSED**
- Printable / shareable order summary (clean slip layout with Order ID, expected date, advance/balance) supports walk-in habits without replacing human conversation. **PROPOSED**
