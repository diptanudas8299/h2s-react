# H2S Hackathon — React + Vanilla JS

A fully responsive hackathon landing page built with **React 18 + JavaScript** (no TypeScript) and **plain CSS** (no Tailwind / no CSS framework). Bundled with **Vite** for fast dev and optimized builds.

## Quick start

```bash
npm install
npm run dev        # start dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
├── main.jsx              # React entry
├── App.jsx               # Page composition (layout root)
├── styles.css            # Design tokens + all styles
├── assets/               # Hero images (bundled)
├── data/
│   └── content.js        # All copy / link / FAQ data (single source of truth)
├── hooks/
│   └── useCountdown.js   # Custom reusable hook
├── components/           # Reusable primitives
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── ImageFrame.jsx
│   ├── SectionHeader.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
└── sections/             # Page sections (one per concern)
    ├── Hero.jsx
    ├── WhoCanParticipate.jsx
    ├── WhatIs.jsx
    ├── WhyParticipate.jsx
    ├── HowToParticipate.jsx
    ├── Challenges.jsx
    ├── Schedule.jsx
    ├── Rewards.jsx
    └── Faqs.jsx
```

## React best-practice highlights

- **Reusable primitives** (`Button`, `Card`, `ImageFrame`, `SectionHeader`) — composed everywhere
- **Separation of concerns**: `components/` (primitives) vs `sections/` (page blocks) vs `data/` (content)
- **Custom hook** (`useCountdown`) for stateful logic
- **`useMemo`** for stable target date (prevents re-creating Date on every render)
- **Accessibility**: semantic landmarks, `aria-*` attributes on FAQ accordion, navbar toggle, timeline; `:focus-visible` styles; `prefers-reduced-motion` honored
- **Keyboard accessible**: interactive timeline supports keyboard via `onFocus` + range input
- **Touch friendly**: hover effects also trigger on focus/click; range slider for mobile timeline navigation
- **Lazy-loaded images** for performance (LCP hero image is eager)
- **Cross-browser**: vendor prefixes (`-webkit-mask-image`, `-webkit-text-stroke`), no exotic APIs

## Features

1. Background animation behind the astronaut (rotating orbit rings, glowing dots, pulsing radial glow, floating motion)
2. Interactive timeline slider with hover, click, focus, and range-input control
3. Cursor hover animation on images (scale + brightness via `.img-frame:hover img`)
4. Live submission countdown
5. Fully responsive at every breakpoint (320px → 1920px+)

## Deploy

The `dist/` folder after `npm run build` is a static site — deploy to Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3, or any static host.
