# Jinmonkon Slides (Reveal.js + Vite + TypeScript)

Minimal slide deck setup using Reveal.js with a built-in theme. Bundled by Vite, written in TypeScript, with scripted PDF export via Playwright Chromium.

## Quick start
1) Install deps:

```sh
npm install
npx playwright install chromium
```

2) Develop:

```sh
npm run dev
```

3) Build static site:

```sh
npm run build
```

4) Export PDF (builds first):

```sh
npm run pdf
```

PDF is written to `dist/slides.pdf` using `npm run preview` + Playwright print-to-PDF (`?print-pdf`).

## Editing slides
- Main entry: `src/main.ts` (Reveal init, theme, plugins).
- Slide markup: `src/slides.ts` (HTML/Markdown-ish sections). Add fragments (`class="fragment"`), auto-animate (`data-auto-animate`), etc.
- Theme: currently `reveal.js/dist/theme/black.css`. Swap imports in `src/main.ts` to another built-in or a custom CSS.

## Assets
- Place images under `public/assets/` (copied to `dist/` at build). You can copy from the repo `figures/` folder into `jinmonkon-slides/public/assets/`.
- Reference images as `/assets/your-image.jpg` in slide markup.

## Notes
- Preview server runs on port 4173 (configured in `package.json` and `vite.config.ts`).
- PDF export script lives at `scripts/pdf-export.mjs`; it spawns `npm run preview`, waits for readiness, and prints.
- Update `tsconfig.json` and `vite.config.ts` as needed (currently standard Vite TS settings).
