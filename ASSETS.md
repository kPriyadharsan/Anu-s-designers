# Visual Asset Inventory — Real Business Photographs (M02.1.4)

All 11 photographs supplied for **Anu's Designers** are stored locally under `client/public/images/portfolio/`, optimized as progressive JPEGs (`max 1200px`, quality `86`), with only plain white outer Instagram frame padding trimmed where present (no garment alterations).

> **Permission Note:** These 11 photographs were supplied directly in this project task as authentic business photographs. Publication permission has **not** been independently verified by the assistant. In particular, **`plum-scalloped-back.jpg`** and **`wine-beaded-gown.jpg`** show identifiable people — please confirm client/model permission before launching publicly.

---

## Active Portfolio Assets (`client/public/images/portfolio/`)

| # | Original Uploaded File | New Local Filename | Visible Subject | Website Placement | Source & Permission Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `media_1798122044698_9e922533.webp` (`1080×1080`) | `pink-scalloped-sleeve.jpg` | Light pink brocade silk blouse with floral embroidery and scalloped beaded net sleeves | Scene 04 3D Orbit Panel, Gallery `AD-HE-01` | Supplied project photo — confirm publish permission |
| 2 | `media_1798122044469_3f9de2d3.webp` (`1080×1350`) | `mauve-floral-sleeve.jpg` | Mauve silk blouse sleeve with teal flower knots, gold/silver leaves, and copper beads (white padding trimmed) | Home Our Work I, Craft Ch. 1, Gallery `AD-HE-02` | Supplied project photo — confirm publish permission |
| 3 | `media_1798122044552_949e2e88.jpg` (`1440×1440`) | `blue-pleated-sleeve.jpg` | Powder blue blouse with pleated sheer sleeves, silver zari cuff, and beaded neckline (white padding trimmed) | Home Our Work II, Home Gallery #2, Craft Ch. 2, Gallery `AD-LT-01` | Supplied project photo — confirm publish permission |
| 4 | `media_1798122044490_95e039a4.webp` (`1440×1801`) | `magenta-neckline-detail.jpg` | Deep magenta silk neckline with antique gold leaf and stone hand embroidery (white padding trimmed) | Home Services I, Services I, Gallery `AD-HE-03` | Supplied project photo — confirm publish permission |
| 5 | `media_1798122044575_9298df5e.jpg` (`1440×1440`) | `green-collar-blouse.jpg` | Deep green sleeveless high-neck silk blouse with gold beaded collar and armhole trim (white padding trimmed) | Home Services II, Craft Ch. 2 inset, Services II, Gallery `AD-LT-02` | Supplied project photo — confirm publish permission |
| 6 | `media_1798122044596_2d0a5c02.webp` (`1080×1080`) | `pink-back-vine-work.jpg` | Close-up of bright pink blouse back and sleeve with gold vine, flower knots, and beads (worn, no face) | Home Gallery #1, Craft Detail 01, Gallery `AD-HE-04` | Supplied project photo — confirm publish permission |
| 7 | `media_1798122044656_91bb5b74.webp` (`1080×1440`) | `turquoise-gold-cuff.jpg` | Turquoise brocade silk blouse sleeve with layered gold beaded floral cuff border | Home Gallery #3, Craft Detail 02, Gallery `AD-HE-05` | Supplied project photo — confirm publish permission |
| 8 | `media_1798122044482_bdc044f5.jpg` (`1440×1440`) | `teal-yellow-floral.jpg` | Teal silk blouse sleeve with yellow floral threadwork and copper beads (white padding trimmed) | Craft Ch. 1 inset, Gallery `AD-HE-06` | Supplied project photo — confirm publish permission |
| 9 | `media_1798122044644_2bb0d529.jpg` (`1320×1760`) | `red-traditional-blouse.jpg` | Back view of red and orange silk saree with gold and stone embroidered blouse back and sleeves (no face) | Craft Page hero backdrop, Gallery `AD-HE-07` | Supplied project photo — confirm publish permission |
| 10 | `media_1798122044614_090c25a9.webp` (`1080×1441`) | `plum-scalloped-back.jpg` | Side-back view of dark plum scalloped blouse with silver beadwork and sleeve tassels (identifiable person) | **Withheld from public gallery & Craft page** pending permission (file kept on disk) | Supplied project photo — **confirm person/model permission before publishing** |
| 11 | `media_1798122044587_b687cf05.jpg` (`1350×1800`) | `wine-beaded-gown.jpg` | Deep wine floor-length gown with full white beadwork and rounded train (identifiable person) | **Withheld from public gallery** pending permission (file kept on disk) | Supplied project photo — **confirm person/model permission before publishing** |

---

## Homepage Real-Time 3D Silk Saree (`client/src/lib/saree3d/`)

The homepage scroll-driven hero uses a **procedural WebGL Three.js 3D silk saree sculpture** (not a flat photo cutout):

| Module | Purpose | Status |
| --- | --- | --- |
| `sareeTextures.js` | Dedicated procedural PBR crimson silk & antique-gold zari textures for pallu (`createPalluPBRTextures`) and pleated skirt/back drape (`createSkirtPBRTextures`) + warm softbox `PMREMGenerator` studio environment | **Illustrative 3D concept** — labeled on Scene 01 |
| `sareeGeometry.js` | Multi-layer diagonal-draped folded 3D saree (`pleatSkirt`, `backDrape`, `palluMain`, `palluStep1–3`), seamless rounded shoulder bridge, slim selvedge edges, and wispy 3-strand golden silk tassels (`kuchus`) | **Illustrative 3D concept** |
| `sareeParticles.js` | Per-layer cell-synchronized dissolve shader + single GPU-instanced multi-part 3D voxel tile cloud for exact spread and re-merge, gold dust motes, volumetric spotlight cone, and antique-gold orbital turntable ring | **Illustrative 3D concept** |
| `createSareeScene.js` | Lifecycle controller (`setProgress`, `setPointer`, `setSize`, `setPaused`, `dispose`), synchronized Scene 04 spinning 3D orbital carousel using 6 flat-lay real studio photos, and `CUSTOM_GLB_PATH` drop-in hook | Active |

## Fallback & Superseded M02.1 Concept Files (`client/public/images/`)

`saree-cutout.webp` (`770×756`, `136 KB` RGBA) is retained only as a static WebGL-unavailable fallback if a device cannot create a WebGL context. Earlier M02.1 concept files (`craft-zari-macro.jpg`, `craft-tailoring.jpg`, `detail-pearl-needle.jpg`, `detail-shears-chalk.jpg`, `detail-silk-tape.jpg`, `detail-zari-medallion.jpg`, `hero-atelier.jpg`, `detail-zari-border.jpg`, `detail-burgundy-silk.jpg`) remain untouched on disk and are no longer rendered in the homepage hero.
