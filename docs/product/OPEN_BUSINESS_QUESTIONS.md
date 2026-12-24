# Open Business Questions for Owner Confirmation

Every item below is **NEEDS OWNER CONFIRMATION**. Do not invent, hardcode, or publish assumptions until the studio owner confirms the answers.

---

## 1. Studio Identity, Contact & Policies *(Blocks Public Launch — P0)*
1. What is the **full shop address** (door number, street, area, landmark, pincode) in Salem?
2. What are the **official phone number** and **WhatsApp number** (same or different)?
3. What are the **opening hours**, weekly holiday, and lunch/break timing if any?
4. Do you accept **walk-ins only** or **appointments**?
5. What are your **official social media links** (is `@anusdesignstudio` on Instagram the exact official account)?
6. Would you like to share a **short verified studio story** (year started, who runs it) for the About section, or keep it minimal?
7. What basic **booking, advance, alteration, cancellation, and refund policies** should appear on order slips?

---

## 2. Services, Gallery & Photo Permissions *(Blocks M04 / M07 — P0)*
8. Which **specific services** beyond *Hand Embroidery Works* and *Ladies Tailoring* should be officially confirmed?
   - Bridal Blouse Stitching?
   - Aari Work?
   - Zardozi Work?
   - Other garment types (gowns, salwar/chudidar, lehengas, kids wear, alterations, saree falls/pico, etc.)?
9. Do you want separate **Bridal** and **Custom** tabs opened in `/gallery`, or keep just *Hand Embroidery* and *Ladies Tailoring*?
10. Please confirm **publication permission** for all **11 existing photos** in `client/public/images/portfolio/`, especially:
    - **`plum-scalloped-back.jpg`** (shows identifiable person)
    - **`wine-beaded-gown.jpg`** (shows identifiable person)
11. Do you have **clean unwatermarked originals** for the supplied photos (current photos mix `"Anu'S"` cursive and `"Anu's Design Studio"` box badges)?
12. Do you want **prices or "starting from" ranges** shown anywhere publicly, or keep quoting privately per enquiry?

---

## 3. Measurements & Garment Templates *(Blocks M05 — P1)*
13. What **exact garment categories** do you measure and stitch?
14. For each category, what **exact measurement fields** do you record and in what order?
15. Default unit: **inches (`in`)**, **centimetres (`cm`)**, or both?
16. Do customers commonly drop off a **sample well-fitting garment** for measurements?
17. Should one customer phone number support **multiple measurement profiles** (e.g., for family members)?
18. Would you like measurement labels/hints in **English only** or **English + Tamil**?
19. Are **`0.25 in` quick `+`/`−` steppers** helpful on phones, or do staff prefer plain typing?

---

## 4. Orders, Workflow & Payments *(Blocks M06 — P1)*
20. Is the **proposed 10-status lifecycle** (`draft`, `awaiting_confirmation`, `confirmed`, `measurements_pending`, `in_progress`, `awaiting_fitting`, `alterations`, `ready_for_collection`, `delivered`, `cancelled`) helpful, or do you prefer a **shorter 5-stage flow** (`New → In Progress → Fitting/Alteration → Ready → Delivered`)?
21. Should an order needing **both Hand Embroidery and Ladies Tailoring** be tracked as **one combined order** (with a 2-step checklist) or **two linked jobs**?
22. Which garments typically require a **trial fitting** before final handover?
23. Do you take an **advance payment**? If yes, do you want a simple cash/UPI/bank payment note recorded in the app *(no online payment gateway)*?
24. Is handover **studio pickup only**, or do you also offer local delivery / courier shipping?
25. Do you want a **printable order slip** (A5/A4 or thermal receipt width)?
26. Would customers like a **private read-only tracking link (`/track/:token`)**, and should it hide or show remaining balance?
27. Should new website enquiries send **owner notifications** (email / WhatsApp manual link)?

---

## 5. Team, Roles & Language *(Blocks M08 — P2)*
28. How many **staff / tailors / artisans** will use the app on day one? *(If just the owner initially, `/workroom` can follow later!)*
29. Will staff use their **own logins** on their phones, or one **shared shop tablet**?
30. Should staff be allowed to see **customer phone numbers** and **order prices**, or keep both owner-only?
31. Should staff be allowed to **record new measurement revisions** and **upload draft gallery photos**?
32. Should the **public site** or **workroom** offer a **Tamil language option** in a future milestone?

---

## 6. Technical & Hosting Choices *(Blocks M04 Deployment — P1)*
33. Preferred **domain name** and **hosting provider** (e.g., Vercel/Netlify for frontend, Render/Railway/VPS for Node API, MongoDB Atlas for DB)?
34. Preferred **image object storage** (Cloudflare R2 vs Cloudinary)?
35. Confirm removing the **9 unused M02.1 concept images** (`2.07 MB`) and unused `HeroSection.jsx` during M04 cleanup.
