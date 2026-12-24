# Measurement System Specification

> **Design Rule:** Do **not** assume one universal measurement form and do **not** hardcode garment-specific measurement fields until the owner confirms which garment categories they actually stitch. **CONFIRMED REQUIREMENT**

---

## 1. Core Principles

1. **Template-driven flexibility:** Every garment category has its own configurable `MeasurementTemplate` created/edited by the owner. Adding a new garment type never requires a code change. **PROPOSED**
2. **Versioned history (never overwrite):** Measurements change over time. Editing a customer's measurements creates a **new revision** (`version: 2, 3, ...`) instead of overwriting past records. Orders keep a reference/snapshot of the exact revision used when stitched! **PROPOSED**
3. **Clear units per entry:** Support `in` (inches) and `cm` (centimetres) explicitly stored on each measurement record so there is never unit confusion between staff members. Default unit: **NEEDS OWNER CONFIRMATION** (many Indian tailoring shops use inches).
4. **Separate fit notes from numbers:** Numbers alone don't capture preference (e.g., "slightly loose armhole", "prefers comfort fit over tight"). Keep a dedicated `notes` field on every profile and per field if needed. **PROPOSED**

---

## 2. Conceptual Structure

```mermaid
erDiagram
    CUSTOMER ||--o{ MEASUREMENT_PROFILE : "has"
    MEASUREMENT_TEMPLATE ||--o{ MEASUREMENT_PROFILE : "defines fields for"
    MEASUREMENT_PROFILE ||--o{ MEASUREMENT_REVISION : "tracks versions"
    ORDER }o--|| MEASUREMENT_REVISION : "locks snapshot of"
```

- **Measurement Template** *(configured by Owner)*
  - `name` *(e.g., filled in once owner confirms garment types — do NOT pre-seed unconfirmed types as official!)*
  - `code` *(short slug)*
  - `defaultUnit`: `'in'` | `'cm'`
  - `fields[]`: ordered list of:
    - `key` *(machine key)*
    - `label` *(plain label shown to tailor, e.g., optional bilingual Tamil helper later)*
    - `group` *(optional visual grouping, e.g., "Upper", "Sleeve", "Back", "Length")*
    - `required` *(boolean)*
    - `helperText` *(short visual hint, e.g., "Measure loosely around...")*
  - `isActive` *(boolean — archive instead of delete so old records remain readable)*

- **Measurement Profile** *(belongs to one Customer + one Template)*
  - `customerId`
  - `templateId`
  - `profileLabel` *(e.g., "Primary", "Daughter — Priya", or "Festive Fit")* **PROPOSED**
  - `latestRevisionNumber`

- **Measurement Revision** *(immutable historical snapshot)*
  - `profileId`
  - `revisionNumber` *(auto-incremented: 1, 2, 3...)*
  - `unit`: `'in'` | `'cm'`
  - `values[]`: array of `{ fieldKey, labelSnapshot, numericValue, note? }` *(storing `labelSnapshot` ensures old orders remain readable even if the template changes later!)*
  - `recordedAt` *(ISO timestamp)*
  - `recordedByUserId` *(Owner or Staff user)*
  - `source`: `'in_studio'` | `'from_sample_garment'` | `'customer_provided'` *(useful context when verifying fit!)* **PROPOSED**
  - `generalNotes` *(fit preferences, posture notes, alteration cautions)*

---

## 3. Handling "Sample Garment" Measurements

In many Indian boutiques, customers drop off an **existing well-fitting garment** instead of being measured directly with a tape. Supporting `source: 'from_sample_garment'` plus a free-text note (e.g., "Match green sample sleeve length, add +0.5 in ease") handles real shop life cleanly without inventing extra tables. **PROPOSED** (confirm with owner whether they do this). **NEEDS OWNER CONFIRMATION**

---

## 4. Phone & Tablet Measurement Entry UX — **PROPOSED**

Recording measurements while standing with a tape measure requires effortless thumb UX:

1. **Large numeric inputs (`inputMode="decimal"`):** Opens the phone number pad immediately; supports fractions / decimals (`14.5`, `36.25`) cleanly.
2. **Minimum 48px row height & generous spacing:** Easy to tap accurately without accidentally hitting neighboring fields.
3. **One-column vertical scroll on mobile (`< 768px`), grouped 2-column grid on tablet:** Group related measurements under clean collapsible headings so the screen never feels like a cramped spreadsheet.
4. **Sticky top bar showing:** Customer Name · Template Name · Unit Toggle (`in` / `cm`) · `"Copy from Previous"` button.
5. **"Copy from Previous" revision flow:** One tap duplicates the customer's last saved revision so staff only change 1–2 updated numbers instead of re-entering everything.
6. **Optional quick quarter-inch steppers** (e.g., `−` / `+` buttons in `0.25` increments, configurable or off by default — validate with tailors first!). **NEEDS OWNER CONFIRMATION**
7. **Auto-save local draft (never lose work):** Save in-progress values to component/session storage if a phone call interrupts measurement entry, prompting to resume.
8. **Side-by-side diff view on history screen:** When comparing Revision 2 vs Revision 1, highlight only changed numbers (e.g., `Changed: +0.5 in`) using an explicit text label + subtle peacock tint (never colour alone).

---

## 5. Questions Before Coding Templates

The following **must** be confirmed by the owner before seeding real measurement templates: **NEEDS OWNER CONFIRMATION**
1. Which exact garment categories do you stitch? (Do not assume categories until confirmed.)
2. Which measurement fields belong in each category, and in what order do you normally measure them?
3. Default unit: inches (`in`), centimetres (`cm`), or both?
4. Do you record measurements from sample garments brought by customers?
5. Should a single customer be able to store multiple profiles per garment type (e.g., for family members under one phone number)?
6. Do you want measurement field hints in English only, or English + Tamil?
