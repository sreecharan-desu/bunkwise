# bunkwise

I built this so students (including me at RGUKT) can see how many classes they can miss and still keep 75% attendance.

**Live:** https://bunkwise-opal.vercel.app

![bunkwise](docs/cover.png)

Add subjects with attended / held counts. Per subject it shows current percentage, safe skips, catch-up classes if you are short, a what-if view, and an end-of-semester plan. Overall percentage across subjects is included for colleges that use that rule. Data stays in localStorage — no backend or login.

![Computer Networks at 68.4%](docs/screenshot.png)

## How to run

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

## Stack

React · TypeScript · Vite · Vitest · Vercel

## Tests

```bash
npm test
```

Formulas in `src/attendance.test.ts` are checked against a brute-force loop.

## License

MIT
