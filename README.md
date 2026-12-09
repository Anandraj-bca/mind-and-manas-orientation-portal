# Mind & Manas – 4-Role Orientation Web Portal & PowerPoint Suite

Interactive 16:9 widescreen orientation portal for **Students**, **Educators**, **Parents**, and **School Coordinators**, presented by **Rathinam Group of Institutions, Coimbatore** for the **Mind & Manas** initiative (**Narcotics Control Bureau (NCB) × CBSE × Vimi Magic**).

## Quick Launch (Local / Offline Ready)

- **One-Click Local Launch:** Double-click `Launch-Portal.bat` (starts the no-cache local server at `http://127.0.0.1:8765/#home` and opens your browser, or falls back directly to `index.html`).
- **Offline Fonts Included:** All `Poppins` and `Nunito Sans` `.woff2` web fonts are bundled locally in `assets/fonts/` so styling stays identical without internet.

## Deploy to Vercel

This project is pure static HTML/CSS/JS with `vercel.json` preconfigured:

```bash
vercel --prod
```

## Editable PowerPoint Exports (`exports/`)

Four synced, editable 16:9 PowerPoint files are generated in `exports/`:

- `exports/Mind-and-Manas-Students.pptx` (11 slides)
- `exports/Mind-and-Manas-Educators.pptx` (8 slides)
- `exports/Mind-and-Manas-Parents.pptx` (7 slides)
- `exports/Mind-and-Manas-Coordinators.pptx` (9 slides)

To ensure exact `Poppins` and `Nunito Sans` rendering in Microsoft PowerPoint on any school computer, install the `.ttf` files located in `assets/fonts/ttf/` before opening the `.pptx` files.

Regenerate all four `.pptx` decks anytime with:

```bash
node scripts/export-pptx.js
```

## Presenter Controls & Mobile Support

- **Next / Previous:** `Right` / `Left` Arrow, `Space`, or **swipe left/right** on mobile phones
- **Fullscreen:** `F` or **Fullscreen** button
- **Slide Grid Overview:** `G` or **Grid** button
- **Speaker Notes & 15–20 Min Session Timer:** `N` or **Notes** button
- **Restart Deck:** `Home` or **Restart** button
- **PDF Export:** Click **PDF** (`Ctrl+P` → Save as PDF, Landscape)
