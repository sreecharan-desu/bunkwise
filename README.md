# guava

I built this so students (including me at RGUKT) can see how many classes they can miss and still keep 75% attendance.

**Live:** [bunkwise-opal.vercel.app](https://bunkwise-opal.vercel.app)

![bunkwise](docs/cover.png)

Add subjects with attended / held counts. Per subject it shows current percentage, safe skips, catch-up classes if you are short, a what-if view, and an end-of-semester plan. Overall percentage across subjects is included for colleges that use that rule. Data stays in localStorage — no backend or login.

![Computer Networks at 68.4%](docs/screenshot.png)

## Architecture

Single-page React app with no backend.

- `src/attendance.ts` – pure integer math: percentage, safe skips, catch-up classes, semester plan, "can I skip today". Targets are whole percentages so results never depend on floating point rounding.
- `src/storage.ts` – localStorage persistence under the key `bunkwise:v1`, plus `parseState`, which validates untrusted JSON (also used for file import). Storage failures (private mode, quota) are tolerated and fall back to defaults.
- `src/share.ts` – builds the plain-text plan for sharing.
- `src/App.tsx` – UI and state.

## Local setup

Requires Node 22+.

```bash
npm ci
npm run dev      # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run lint` | oxlint |
| `npm test` | Vitest, runs offline with no external services |
| `npm run build` | type-check with `tsc -b`, then production build to `dist/` |
| `npm run preview` | serve the production build locally |

CI (`.github/workflows/ci.yml`) runs lint, tests and build on every push to `main`/`master` and on pull requests.

## Tests

Unit tests cover the formulas (checked against brute-force loops over small inputs), storage and import validation, and the share text. Storage is injected as an in-memory fake, so no browser is needed.

## Deployment

The build output is static (`dist/`), so any static host works. The live site is deployed on Vercel with the Vite preset (`npm run build`, output `dist`).

## License

MIT
