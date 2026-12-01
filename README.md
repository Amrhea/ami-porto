# Amirul — Single-Page Personal Portfolio Website

A clean, minimalist **single-page** personal portfolio website built with plain HTML, CSS, and JavaScript (no build step required). Visitors simply scroll up and down through all sections without navigating between separate pages, while clicking any 3D Artwork or Game Project opens a clean in-page modal overlay.

## How to Preview Locally

1. Open a terminal inside this folder (`portfolio-landing-redesign`).
2. Start a simple local server so interactive `.glb` 3D models load cleanly:
   - Windows: `py -m http.server 8000`
   - macOS/Linux: `python3 -m http.server 8000`
3. Open `http://localhost:8000` in your browser.

> Note: Interactive `.glb` models use the bundled offline `vendor/model-viewer-umd.min.js`, so they work even without an internet connection when served through a local server.

## Single-Page Sections (`index.html`)

1. **Navigation Bar** — Smooth scroll links (`Home`, `Profile`, `3D Art`, `Game Projects`, `Contact`) with active-section highlighting and responsive mobile menu.
2. **Hero (`#home`)** — Clean centered introduction with your background, primary role, prioritized 3D Art button, and Game Projects button.
3. **Profile & Creative Focus (`#profile`)** — Compact focus strip (`3D Art`, `UI/UX Design`, `Game Development`, `Blender`) and brief student summary.
4. **Selected 3D Artwork (`#artwork`)** — 4 featured artworks in an alternating 2×2 bento grid supporting static renders and interactive `.glb` models (drag to rotate, pinch/scroll to zoom, no auto-rotate) plus an enlarged in-page detail modal.
5. **What I Can Contribute (`#contributions`)** — 4 honest role cards (`3D Artist`, `UI/UX Designer`, `Game Designer`, `Project Manager`).
6. **Game Projects (`#projects`)** — 4 collaborative game project cards with an in-page detail modal showing responsibilities, optional playable embed, and a conditional itch.io link (only when a real URL is provided).
7. **FAQ (`#faq`)** — 4-question accordion.
8. **Let's Connect & Contact (`#contact`)** — CTA banner with direct contact cards (Email, WhatsApp, itch.io).
9. **Footer** — Name, role tagline, single-page navigation links, contact details, and Back to Top.

## How to Update Your Content

All website copy, artwork items, game projects, FAQ items, and contact links live in **`js/content.js`**:

1. **Hero Static Render:** Place your render inside `assets/images/`, update `hero.image` (e.g. `"assets/images/hero-render.png"`), and set `isPlaceholder: false`.
2. **3D Artworks:**
   - Static image: place in `assets/art/` and set `type: "image"`, `image: "assets/art/your-file.png"`, `isPlaceholder: false`.
   - Interactive `.glb`: place in `assets/models/` and set `type: "model"`, `model: "assets/models/your-model.glb"`, optional `poster: "assets/art/preview.png"`, `isPlaceholder: false`.
3. **Game Projects:** Place covers in `assets/games/` and update `games` in `js/content.js`. Leave `itchUrl: ""` empty until a real itch.io URL exists.
4. **Contact Info:** Edit `contact` at the bottom of `js/content.js` to update your Email, WhatsApp, or itch.io links.
