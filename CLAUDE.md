# Cockpit — First Motion

Vite + React + TypeScript. Hero uses a CSS rolling-number metric on load (transform only).

## Commands

- `npm install` — install dependencies
- `npm run dev` — local dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — lint with oxlint

## Performance budget

Every build must stay inside this budget. Do not ship regressions.

- **LCP** < 2.5s
- **INP** < 200ms
- **CLS** < 0.1
- **JS bundle** < 250KB gzipped
- Images: WebP/AVIF preferred; no raw PNG > 200KB; `loading="lazy"` below the fold; reserve space to avoid layout shift
- Prefer CSS over JS for motion; respect `prefers-reduced-motion`

## Quality bar

- Contrast ≥ 4.5:1, visible focus rings, meaningful `alt` text
- Check 375 / 768 / 1280px; no horizontal scroll on mobile
- One `h1` per page; heading levels never skip
- No secrets in the repo; never commit `.env*`

## Working rules

- Test on localhost before committing
- Do not push to GitHub until asked
- Keep this file short; add rules only when they keep getting repeated
