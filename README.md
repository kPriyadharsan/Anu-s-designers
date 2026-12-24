# Anu's Designers — M01 Foundation

Digital boutique foundation for **Anu's Designers** (*Ladies Tailoring & Hand Embroidery Works*, Salem, Tamil Nadu, India).

This repository implements **M01 (Project Foundation, Architecture & Premium Design System)**: a maintainable React/Vite frontend paired with an Express/Mongoose backend skeleton, a bespoke editorial design system, a reusable GSAP + Motion animation architecture, and an honest placeholder-first homepage shell.

> **Milestone Scope:** M01 does not include the full multi-page website, authentication, admin dashboard, booking management, live enquiry submission, or AI features. All unverified business details and missing boutique photographs are explicitly labeled as placeholders.

---

## Technology Stack

**Frontend (`client/`)**
- React 19 (JavaScript / JSX) & Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7
- GSAP 3 + ScrollTrigger (scroll-driven storytelling)
- Motion for React (`motion/react` for interface transitions)
- Lucide React (minimal line icons)
- React Hook Form & Zod v4 (validation foundation in `client/src/lib/schemas.js`)

**Backend (`server/`)**
- Node.js (ES Modules, requires Node >= 20)
- Express 5
- MongoDB & Mongoose 9
- dotenv
- Helmet
- CORS

---

## Folder Structure

```text
anus-designers/                 (workspace root)
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/
│   │       └── hero-atelier.jpg
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── common/         # BrandMark, EditorialMedia, HairlineLink, SectionHeader
│       │   ├── layout/         # Layout, Navbar, Footer
│       │   └── sections/       # Hero, BrandIntro, Craftsmanship, Services, Gallery, EnquiryCTA
│       ├── data/               # Centralized media, navigation & editorial content registries
│       ├── hooks/              # Hero entrance, ScrollReveal, Parallax, ReducedMotion, Title
│       ├── lib/                # GSAP setup, Motion presets, API helper, Zod schema
│       ├── pages/              # HomePage, PlaceholderPage, NotFoundPage
│       ├── styles/             # tokens.css, index.css
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/             # env.js, database.js
│       ├── controllers/        # healthController.js
│       ├── middleware/         # notFound.js, errorHandler.js
│       ├── models/             # Reserved for future milestones
│       ├── routes/             # index.js, healthRoutes.js
│       ├── services/           # healthService.js
│       ├── app.js
│       └── server.js
├── .gitignore
├── package.json
└── README.md
```

---

## Design System

| Token | Hex | Usage |
| --- | --- | --- |
| Warm ivory | `#F5F0E8` | Primary editorial canvas and light ink on dark sections |
| Deep charcoal | `#211E1B` | Primary ink, hero ground, services index, footer |
| Burgundy | `#6E2436` | Editorial accents, eyebrow markers, enquiry CTA plane |
| Champagne gold | `#C5A46D` | Hairlines, indices, subtle focus states, dark-mode accents |
| Muted beige | `#D9C8B5` | Tonal craft section surface, dividers, placeholder frames |

**Typography**
- Display / Editorial Headings: **Cormorant Garamond**
- Body / UI / Metadata: **Plus Jakarta Sans**

**Animation Principles**
- GSAP ScrollTrigger drives hero entrance, section reveals, and desktop-only subtle parallax.
- Motion for React drives UI transitions (mobile navigation drawer, gallery preview lightbox).
- All animations clean up via `gsap.matchMedia()` / `revert()` and honor `prefers-reduced-motion` (`<MotionConfig reducedMotion="user">` + media queries).

---

## Installation

Install dependencies for both workspaces from the repository root:

```bash
npm run install:all
```

Or install each workspace independently:

```bash
npm --prefix client install
npm --prefix server install
```

---

## Environment Variables

Copy `server/.env.example` to `server/.env` and update values for your environment (never commit real secrets or credentials):

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `5000` | Port for the Express API server |
| `NODE_ENV` | `development` | Runtime mode (`development` or `production`) |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin(s), comma-separated |
| `MONGODB_URI` | *(empty)* | MongoDB connection URI (required for healthy DB status) |
| `MONGO_CONNECT_TIMEOUT_MS` | `3000` | Server selection / connect timeout in milliseconds |

Optional frontend override (in `client/.env`):
- `VITE_API_BASE_URL` — defaults to `/api` (proxied to `http://localhost:5000` by Vite during local development).

---

## Development & Production Commands

From the repository root:

```bash
# Start frontend dev server (http://localhost:5173)
npm run dev:client

# Start backend dev server with file watching (http://localhost:5000)
npm run dev:server

# Build production frontend bundle (outputs to client/dist)
npm run build

# Preview production frontend build locally
npm run preview

# Start backend in standard mode
npm run start
```

---

## Health Endpoint

`GET /api/health`

Reports server metadata and real MongoDB connectivity without exposing credentials:
- **`200 OK`** when MongoDB is connected (`status: "ok"`).
- **`503 Service Unavailable`** when MongoDB is unavailable or unconfigured (`status: "degraded"`), allowing the server to start gracefully in offline/foundation environments.

---

## Replacing Placeholder Media

All image metadata lives in [`client/src/data/media.js`](client/src/data/media.js).

1. Add verified boutique photography to `client/public/images/`.
2. Update the matching `src` field in `client/src/data/media.js` and set `isPlaceholder: false`.
3. Update editorial copy and contact details inside `client/src/data/siteContent.js`.
