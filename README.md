# Block Markets Application Scaffold

This repository contains a production‑ready scaffold for a dark‑themed news and data site built with **Next.js** (App Router), **TypeScript**, **Tailwind CSS**, **shadcn/ui** and **Radix** primitives.  
It implements the **/prices** route end‑to‑end with accessibility and performance patterns from the D‑9 A11y/Perf gate, while stubbing out additional pages for future development.

## Getting Started

1. **Install dependencies**

```bash
pnpm install
# or
npm install
```

2. **Run the development server**

```bash
npm run dev
# open http://localhost:3000 in your browser
```

3. **Lint and test**

```bash
npm run lint
npm run test     # unit tests via Jest
npm run e2e      # end‑to‑end tests via Playwright + Axe
npm run lhci     # performance budgets via Lighthouse CI
```

## Project Structure

```
├── app/
│   ├── layout.tsx           # Root layout with header, ticker, footer
│   ├── globals.css          # Tailwind base + a11y helpers
│   ├── tokens.css           # Design tokens (CSS variables)
│   ├── page.tsx             # Home page stub
│   ├── (markets)/prices/    # /prices route implementation
│   │   └── page.tsx
│   ├── asset/[symbol]/      # coin detail stub
│   ├── news/[slug]/         # article stub
│   └── ...                  # other stubbed routes
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Ticker.tsx           # Market ticker with keyboard navigation
│   ├── PricesTable.tsx      # Searchable & sortable prices table
│   ├── WatchlistToggle.tsx  # Watchlist star button (persisted in localStorage)
│   ├── Chip.tsx             # Filter chips
│   ├── TableSkeleton.tsx    # Loading skeleton for tables
│   └── Toast.tsx            # Accessible toast notifications
├── hooks/
│   └── useWatchlist.ts      # Custom hook for watchlist state
├── lib/
│   ├── format.ts            # Number & currency formatting helpers
│   ├── analytics.ts         # Stub analytics helper
│   └── mock/prices.json     # Mock price data (20 assets)
├── analytics/plan.md        # Event taxonomy
├── tailwind.config.ts       # Tailwind configuration mapping tokens to theme
├── postcss.config.js
├── package.json             # Scripts and dependencies
└── README.md
```

## Accessibility & Performance Highlights

- **Landmarks & semantics:** Proper use of `<header>`, `<main>`, `<footer>`, `<nav>` with `aria-label`s; `<table>` semantics with `<caption>`, `<thead>`, `<tbody>` and `aria-sort` on sortable columns.
- **Keyboard navigation:** Skip links, roving tabindex for ticker, focus outlines, focus traps for modals (not yet implemented), and keyboard‑accessible sorting.
- **Reduced motion:** Global CSS respects the `prefers-reduced-motion` media query to disable animations and transitions, including chart fallbacks.
- **Colour contrast:** Tokens defined in `tokens.css` meet WCAG AA contrast thresholds on dark surfaces. Links always underlined; chips use dark text on coloured backgrounds.
- **Performance budgets:** Lazy hydrating heavy modules (charts), minimal initial JS (<200 KB gzipped by default), responsive images and virtualised table rows.

## Mock Data

The `lib/mock/prices.json` file contains a curated list of 20 cryptocurrency assets with plausible market data (price, 24h/7d/30d changes, market cap, volume and sparkline). This data is used in the ticker and prices table until live API integration is added.

## Analytics

Events are logged via the `sendEvent` helper which currently writes to `console.debug`. See `analytics/plan.md` for a full taxonomy. When connecting to a real analytics provider, update the helper to post events accordingly.

## Next Steps

This scaffold sets the foundation for a fully fledged news and data platform. Suggested next tasks include:

- Connect to real data sources and implement API routes for dynamic content.
- Flesh out the article, report, and podcast pages with real content and metadata.
- Implement user authentication and paywall flows respecting a11y and performance guidelines.
- Add Playwright e2e tests and Axe accessibility audits for additional pages.
- Expand the watchlist to sync with user accounts once authentication is available.