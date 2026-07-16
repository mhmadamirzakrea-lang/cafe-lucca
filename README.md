# Café Lucca ☕

A premium single-page café landing site — portfolio demo. Dark, rich, and
cozy — like sitting inside a warm café at night. Built with
**Vite + React + Tailwind CSS v4 + Framer Motion**.

![Café Lucca](public/favicon.svg)

## ✨ Highlights

- **Signature hero** — a coffee cup whose splash *breaks out* of the frame,
  looping steam, glossy leaves and scattered beans on independent parallax
  layers that respond to both scroll and mouse movement, plus a row of trust
  badges.
- **Rich espresso palette** — layered deep browns (#201009 → #2A150C → #33200F),
  warm cream type, caramel & terracotta accents, sage-green leaves. Editable in
  `businessConfig.palette` — one object recolors the whole site.
- **Type pairing** — Fraunces display serif, Inter body, Dancing Script for
  the small script eyebrow labels. All self-hosted.
- **Sections** — Hero · About ("More Than Just Coffee") · Popular Picks
  carousel · full tabbed Menu (preview strip + inline expand) · Features band ·
  Newsletter + Footer.
- **Motion & polish** — scroll reveals, hover lift + warm glow, spring physics;
  fully responsive and mobile-first; respects `prefers-reduced-motion`.
- **Accessible & fast** — lazy-loaded images, alt text, keyboard-friendly
  controls, semantic landmarks.

## 🎛️ Editing content

Everything you'd want to change lives in **one file**:

```
src/businessConfig.js
```

Every editable field is marked with a `// ⇐ EDIT` comment — brand name, copy,
prices, links, and image paths. Change the brand name in one place
(`brand.name`) to rebrand the whole site.

### Swapping images

The site ships with lightweight **SVG placeholders** in `src/assets/` so the
layout works immediately. To use real transparent-PNG cutouts (hero cup+splash,
leaves, bean clusters, drink photos):

1. Drop your files in `src/assets/` (or `public/`).
2. Point the matching import path / field in `businessConfig.js` at them.

Keep the hero cup as a transparent cutout so it can overflow the hero frame.

## 🚀 Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the build locally
```

## ▲ Deploy to Vercel

This is a standard Vite app — Vercel auto-detects it.

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

Push to a Git repo and import it in Vercel, or run `vercel` from the CLI.

## 🗂️ Structure

```
src/
├─ businessConfig.js      ← all editable content (the one file to edit)
├─ App.jsx                ← composes the sections
├─ index.css             ← Tailwind v4 theme (palette + fonts + steam keyframes)
├─ assets/               ← SVG placeholder cutouts (swap for real PNGs)
└─ components/
   ├─ Navbar.jsx
   ├─ Hero.jsx            ← the star: breaking-frame cup, steam, parallax
   ├─ About.jsx
   ├─ PopularPicks.jsx    ← horizontal drink carousel
   ├─ Features.jsx
   ├─ SiteFooter.jsx      ← newsletter + footer (deep mocha)
   ├─ Reveal.jsx          ← scroll fade/slide-in wrapper
   └─ icons.jsx
```

---

Placeholder brand, copy, and imagery — swap freely. © 2026 Café Lucca (demo).
