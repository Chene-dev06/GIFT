# Lina's Dreamy Birthday

A one-page birthday experience built with React 19, Vite, TypeScript, GSAP, custom CSS and Web Audio API.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Customize

- Birthday message and sign-off: `src/App.tsx` (`message` constant and `.letter-sign` markup).
- Theme colors, typography, spacing and responsive styles: `src/style.css`.
- Font pairing: Cormorant Garamond, Allura and DM Sans are loaded from Google Fonts.
- Sound: completely removed; the experience is silent, including the countdown.

The site intentionally does not include a friendship date or year.
