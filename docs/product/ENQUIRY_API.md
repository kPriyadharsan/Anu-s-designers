# Enquiry API & Launch Readiness Contract (M04)

Documents the live public enquiry backend implemented in M04 (`server/` + `client/`).

---

## 1. Endpoint

- **`POST /api/enquiries`** (mounted under `/api` in `server/src/routes/index.js`)
- Public, unauthenticated, JSON payload (`limit: 100kb` inherited from `server/src/app.js`).
- Single-instance in-memory rate limiter: **15 requests per 15 minutes** per `req.ip` (see §5 Limitations).

---

## 2. Accepted Request Fields

| Field | Required | Validation Rule | Stored In DB? |
| --- | :---: | --- | :---: |
| `fullName` | Yes | String, trimmed, `2–80` chars | Yes |
| `phone` | Yes | String, allowed chars `+`, digits, spaces, `-`, `(`, `)`, `.`; **`7–15` real digits** | Yes (`phone` + non-unique `phoneNormalized`) |
| `email` | No | Empty string or valid email (`<= 120` chars, lowercased) | Yes |
| `serviceCategory` | Yes | `'hand-embroidery'` \| `'ladies-tailoring'` \| `'general'` | Yes |
| `occasion` | No | String, trimmed, `<= 80` chars | Yes |
| `requiredDate` | No | Empty string or real calendar date `YYYY-MM-DD`, **`>= today` in `Asia/Kolkata`** | Yes (date-only string — no timezone shift) |
| `designReference` | No | String, trimmed, `<= 40` chars (e.g., `AD-HE-01`) | Yes |
| `message` | Yes | String, trimmed, `10–1000` chars | Yes |
| `website` | No *(honeypot)* | Hidden anti-spam string; non-empty drops silently with `202` | **No (never stored)** |

Any unexpected keys (`status`, `role`, `_id`, etc.) are ignored; `Enquiry.create()` receives an explicit allowlisted object only.

---

## 3. Response Behaviour

| HTTP Status | Condition | Body Shape |
| :---: | --- | --- |
| **`201 Created`** | Valid enquiry **persisted in MongoDB** | `{ status: 'created', message, enquiry: { enquiryNumber, serviceCategory, serviceLabel, occasion, requiredDate, designReference, submittedAt } }` |
| **`202 Accepted`** | Honeypot `website` field populated (not persisted) | `{ status: 'accepted', message: 'Request received.' }` |
| **`400 Bad Request`** | Validation failure, malformed JSON, or Mongoose `ValidationError` | `{ status: 'error', message, errors?: { [field]: msg } }` |
| **`429 Too Many Requests`** | Exceeded per-IP rate limit window (`Retry-After` header set) | `{ status: 'error', message }` |
| **`503 Service Unavailable`** | MongoDB is offline / degraded | `{ status: 'error', message: 'Enquiry submission is temporarily unavailable...' }` |
| **`500 Internal Server Error`** | Unexpected persistence error (no internal trace leaked) | `{ status: 'error', message }` |

---

## 4. Database Model (`server/src/models/Enquiry.js`)

- Collection: `enquiries` (`timestamps: true`, `strict: true`, `versionKey: false`).
- Fields: `enquiryNumber` (unique `ENQ-YYYY-<6 hex>`), `fullName`, `phone`, `phoneNormalized`, `email`, `serviceCategory`, `occasion`, `requiredDate`, `designReference`, `message`, `source` (`'website'`), `status` (`'new' | 'contacted' | 'converted' | 'closed'`).
- Indexes: `{ enquiryNumber: 1 }` (unique), `{ phoneNormalized: 1 }` (**non-unique** — shared family phone numbers allowed), `{ status: 1, createdAt: -1 }`.
- Does **not** auto-create or merge `Customer` records and stores zero measurements/payments.

---

## 5. Security, Privacy & Known Limitations

- **Zero PII in server logs:** `fullName`, `phone`, `email`, and `message` are never logged.
- **No false delivery claims:** Submission saves to MongoDB only — it does **not** send WhatsApp or email notifications.
- **Rate limiter limitation:** `createInMemoryRateLimiter` stores state in Node memory only (resets on restart; **not shared across multiple server instances**). It relies on Express `req.ip` and does not blindly trust `X-Forwarded-For` headers unless `trust proxy` is configured in production.
- **Live MongoDB note:** Configure `MONGODB_URI` in `server/.env` (see `server/.env.example`) before accepting real enquiries.

---

## 6. Running & Testing

```bash
# Backend automated tests (Node 22 built-in test runner)
node --test server/tests/enquiry.test.js

# Start backend API (default http://localhost:5000)
npm run dev:server

# Start frontend dev server (proxies /api -> http://localhost:5000)
npm run dev:client

# Frontend production build
npm run build
```

## 7. Deferred Beyond M04
Admin dashboard, authentication, customer management, measurement templates/revisions, orders/workroom, `/track/:token`, gallery upload manager, object storage, and WhatsApp/email notifications.
