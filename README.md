# PLAYER ONE — Kartik Suru

A playable retro-arcade portfolio. CRT boot sequence, game HUD that collects coins as you
scroll, a pixel character (pure CSS box-shadow — zero image assets) that runs along the
bottom of the screen, a pixelated 3D game cartridge, projects as quest cartridges on a
pinned horizontal shelf, and chiptune sound effects synthesized live in WebAudio.

**Stack:** Next.js 15 (static export) · React 19 · Lenis · GSAP ScrollTrigger · React Three Fiber · Zustand

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Cloudflare

The project uses `output: "export"` — it builds to plain static files in `out/`,
which Cloudflare Pages serves as-is (no adapter, no server runtime needed).

### Option A — Git integration (recommended)

1. Push to GitHub (already set up).
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick this repo and set:
   - **Build command:** `npx next build`
   - **Build output directory:** `out`
4. Every push to `main` auto-deploys.

### Option B — direct from your machine

```bash
npm run deploy
```

(Requires `npx wrangler login` once.)

## Where the content lives

All copy, projects, skills and timeline entries are plain data in
[`lib/data.ts`](lib/data.ts) — edit that one file to update the site.
The pixel character sprites live in [`lib/pixelart.ts`](lib/pixelart.ts) as text art.

## Controls

- **SND** toggle in the HUD enables 8-bit sound effects (off by default).
- **CRT** toggle switches the scanline overlay.
- Coins are earned by scrolling. They are worth nothing. That's the point.
