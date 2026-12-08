# Cockpit — First Motion

Vite + React starter with an animated hero: a rolling-number counter on a fake metric. Built through the prompt → generate → refine → ship loop.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The metric digits roll into place on load.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Vite on port 5173 |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Serve the production build |
| `npm run lint` | Lint with oxlint |

## Performance budget

See `CLAUDE.md`. Current production JS stays under 250KB gzipped.
