# Anu's Designers — Boutique Website (M02 Frontend Complete)

Editorial boutique website for **Anu's Designers** (*Ladies Tailoring & Hand Embroidery Works*, Salem, Tamil Nadu, India).

**Current Milestone:** **M02 — Complete Premium Frontend Experience** built directly on top of the M01 foundation. All five customer-facing routes are implemented with reusable editorial components, GSAP + ScrollTrigger storytelling, Motion for React UI transitions, route-level lazy loading, and vendor code splitting.

> **Milestone Scope:** Backend enquiry persistence, MongoDB models, authentication, admin dashboard, and booking management are intentionally deferred beyond M02. Unverified owner details and temporary concept visuals are explicitly identified as placeholders.

---

## Pages Implemented

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | Home | Full-screen hero, brand introduction, alternating craftsmanship showcase, featured services bands, asymmetric featured gallery with lightbox & design enquiry links, brand statement (`"Beauty lives in the details."` — proposed copy), burgundy enquiry CTA, footer |
| `/craft` | Craft | Dark editorial hero, traditional craft preface, dedicated Hand Embroidery and Ladies Tailoring chapters, detail studies strip, image-led storytelling sequence |
| `/services` | Services | Confirmed disciplines with imagery, enquiry topic lists, and deep links to `/enquire?service=...`, plus clearly labeled unconfirmed sub-service placeholders (zero fabricated pricing) |
| `/gallery` | Gallery | Asymmetric portfolio grid, smooth category filtering (`All Plates`, `Hand Embroidery`, `Ladies Tailoring`, plus unpublished pending states for `Bridal Designs` and `Custom Designs`), full-screen lightbox with keyboard navigation (`ArrowLeft` / `ArrowRight` / `Escape`), direct design reference enquiry links |
| `/enquire` | Enquire | React Hook Form + Zod v4 validation, service selection, optional occasion & required date, auto-linked gallery reference ID (`?ref=...`), loading/success/error states, honest **M02 Demo Preview** receipt (does not claim real submission), WhatsApp number placeholder |

---

## Technology Stack

**Frontend (`client/`)**
- React 19 (JavaScript / JSX) & Vite 8 (Rolldown bundler)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router v7
- GSAP 3 + ScrollTrigger (scroll-driven storytelling & parallax)
- Motion for React (`motion/react` for drawer, filter underlines, lightbox & page transitions)
- Lucide React icons
- React Hook Form & Zod v4 (`@hookform/resolvers`)

**Backend (`server/` — preserved unchanged from M01)**
- Node.js (ES Modules, >= 20), Express 5, MongoDB / Mongoose 9, dotenv, Helmet, CORS
- `GET /api/health` (`200` connected / `503` degraded)

---

## Folder Structure

```text
anus-designers/                 (workspace root)
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js          # Includes Rolldown vendor codeSplitting
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/
│   │       ├── hero-atelier.jpg       # Temporary concept visual
│   │       ├── craft-zari-macro.jpg   # Temporary concept visual
│   │       └── craft-tailoring.jpg    # Temporary concept visual
│   └── src/
│       ├── components/
│       │   ├── common/         # BrandMark, EditorialMedia, GalleryLightbox, HairlineLink, PageHero, RouteFallback, SectionHeader
│       │   ├── layout/         # Layout, Navbar, Footer
│       │   └── sections/       # Hero, BrandIntro, Craftsmanship, ServicesPreview, GalleryPreview, BrandStatement, EnquiryCta
│       ├── data/               # media.js, navigation.js, siteContent.js
│       ├── hooks/              # useDocumentTitle, useHeroEntrance, useParallax, usePrefersReducedMotion, useScrollReveal, useScrollScale
│       ├── lib/                # api.js, gsap.js, motion.js, schemas.js
│       ├── pages/              # HomePage, CraftPage, ServicesPage, GalleryPage, EnquirePage, NotFoundPage
│       ├── styles/             # tokens.css, index.css
│       ├── App.jsx             # React.lazy + Suspense route definitions
│       └── main.jsx
├── server/                     # Preserved M01 backend foundation
├── .gitignore
├── package.json
└── README.md
```

---

## Commands

```bash
# Install dependencies (both workspaces)
npm run install:all

# Start frontend dev server (http://localhost:5173)
npm run dev:client

# Start backend dev server (http://localhost:5000)
npm run dev:server

# Production frontend build (outputs to client/dist)
npm run build

# Preview production build
npm run preview
```

---

## Replacing Placeholder Content & Photography

- **Images:** Drop verified studio photographs into `client/public/images/` and update the matching `src` entries in [`client/src/data/media.js`](client/src/data/media.js) (setting `isPlaceholder: false`).
- **Editorial copy, services, gallery items & contact info:** Update [`client/src/data/siteContent.js`](client/src/data/siteContent.js).
- **WhatsApp link:** Once the verified business phone number is supplied, wire it into the WhatsApp controls on `EnquiryCtaSection.jsx` and `EnquirePage.jsx`.

## Environment Variables (`server/.env`)

Copy `server/.env.example` to `server/.env` (never commit secrets). See `server/.env.example` for `PORT`, `NODE_ENV`, `CLIENT_ORIGIN`, `MONGODB_URI`, and `MONGO_CONNECT_TIMEOUT_MS`.
