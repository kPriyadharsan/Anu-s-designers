# Anu's Designers — Website & Enquiry API (M04)

Mobile-first website for **Anu's Designers** (*Ladies Tailoring & Hand Embroidery Works*, Salem, Tamil Nadu, India).

**Current Milestone:** **M04 — Public Website Launch Readiness + Live Enquiry Integration** (Peacock Green × Warm Ivory × Antique Gold design system, Three.js 3D silk saree hero, 9 publicly displayed garment photos with 2 identifiable-person photos withheld pending permission, M03 product specs in `docs/product/`, and live `POST /api/enquiries` backend endpoint).

> **Scope Note:** Admin dashboard, login/authentication, customers, measurements, orders, payments, tracking links, and gallery upload management are deferred to M05–M08 (see `docs/product/IMPLEMENTATION_ROADMAP.md`).

---

## Pages Implemented

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | Home | Real-time Three.js 3D silk saree hero (scroll-driven voxel spread & exact re-merge, pauses off-screen via `IntersectionObserver`), brand intro, Craftsmanship showcase, Services preview, balanced Gallery preview (Hand Embroidery + Ladies Tailoring), `"Good work is in the details."`, peacock-green CTA, footer |
| `/craft` | Craft | Neutral-scrim hero preserving original silk colour, Embroidery & Tailoring chapters, close-up detail strip, 3-step process |
| `/services` | Services | Two confirmed services (`Hand Embroidery Works`, `Ladies Tailoring`) with zero fabricated prices, plus clearly separated pending-confirmation slots |
| `/gallery` | Gallery | Category filters (`All Work`, `Hand Embroidery`, `Ladies Tailoring`, pending `Bridal`/`Custom`), 9 public garment photos (`plum-scalloped-back.jpg` & `wine-beaded-gown.jpg` withheld pending permission), accessible lightbox (focus entry, Tab trap, Escape, focus restore, arrows) |
| `/enquire` | Enquire | React Hook Form + Zod v4 + server validation (`7–15` digit phone check, optional date `>= today` in `Asia/Kolkata`), honeypot, live `POST /api/enquiries` submission, honest `503` / network retry preserving form inputs, exact service label confirmation receipt |

---

## Technology Stack

- **Frontend (`client/`):** React 19, Vite 8 (Rolldown), Tailwind CSS v4, React Router v7, GSAP 3 + ScrollTrigger, Motion, Three.js, React Hook Form + Zod v4, Lucide React (JS/JSX only)
- **Backend (`server/`):** Node.js (>=20, ES Modules), Express 5, Mongoose 9, dotenv, Helmet, CORS
- **Endpoints:** `GET /api/health` (`200` connected / `503` degraded), `POST /api/enquiries` (`201` saved / `202` honeypot dropped / `400` validation / `429` rate limit / `503` DB offline)

See [`docs/product/ENQUIRY_API.md`](docs/product/ENQUIRY_API.md) for the complete API contract and limitations.

---

## Commands

```bash
# Install dependencies
npm run install:all

# Start backend API (http://localhost:5000)
npm run dev:server

# Start frontend dev server (http://localhost:5173 — proxies /api to :5000)
npm run dev:client

# Run backend automated tests (Node built-in runner)
node --test server/tests/enquiry.test.js

# Build frontend production bundle (outputs to client/dist)
npm run build

# Preview production build
npm run preview
```

---

## Environment Variables (`server/.env`)

Copy `server/.env.example` to `server/.env` (never commit secrets). Key variables:
- `PORT` (default `5000`)
- `NODE_ENV` (`development` / `production`)
- `CLIENT_ORIGIN` (comma-separated allowed origins, default `http://localhost:5173`)
- `MONGODB_URI` (MongoDB connection string — required for live enquiry persistence; without it `POST /api/enquiries` returns `503 Service Unavailable`)
- `MONGO_CONNECT_TIMEOUT_MS` (default `3000`)

Optional frontend env var: `VITE_API_BASE_URL` (defaults to `/api`). Never put secrets in `VITE_*` variables.
