# Rocket Demo Assistant Marketing Site

Production-ready internal marketing website for Rocket Demo Assistant.

## Stack

- React 18
- Vite 5
- Plain CSS (no UI framework)

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

Run locally:

```bash
npm install
npm run dev
```

Deploy:

```bash
npm run deploy
```

GitHub Pages settings:

- Source branch: `gh-pages`
- Folder: `/(root)`

Final URL format:

- `https://<username>.github.io/rocket-demo-assistant-site/`

## Analytics Hook

CTA events call `track()` in `src/lib/analytics.js`.

- Uses `window.gtag` when available
- Falls back to `window.plausible` when available
- Logs events in dev if no analytics SDK is present

## Assets

- `public/favicon.svg`
- `public/rocket-mark.svg`
- `public/og-image.svg`
