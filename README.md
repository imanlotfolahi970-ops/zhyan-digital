# ژیان دیجیتال — Zhyan Digital

A modern, RTL-first Persian e-commerce storefront for mobile accessories, gaming gear, and tech gadgets — built with the Next.js App Router.

## Features

- **Glassmorphism dark/light UI** with a `class`-based theme toggle (dark by default) and CSS-variable design tokens
- **Hero slider** with autoplay progress indicators and pause-on-hover
- **Flash deals** with live countdown timers (session-persisted deadlines, hydration-safe)
- **Live search modal** — debounced client-side fetch against `/api/search`, keyboard navigation (`Ctrl+K` / `Esc`), skeleton states
- **Device compatibility filter** — pick your phone brand/model; products without restrictions are treated as universal
- **Modern product page** — thumbnail gallery with zoom, badge system (flash deal / discount / stock / best seller), compatibility status, spec grid, description & reviews tabs, related products
- **Slide-over cart drawer** — quantity steppers, free-shipping progress bar, persisted to `localStorage`
- **Sticky mobile bottom nav** with cart badge
- **Catalog page** — URL-synced filters (`category`, `device`, `q`, `sort`, price range), filter chips, mobile filter sheet
- **Checkout flow** — shipping methods, order summary, mock order placement with tracking code
- **Mock catalog** — 26 products across 8 categories, spec dictionaries, Persian formatting via `Intl.NumberFormat("fa-IR")`
- **Self-hosted Vazirmatn font** (no build-time network dependency)

## Tech stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 15 (App Router) + TypeScript                |
| Styling    | Tailwind CSS 3.4 + CSS variables                    |
| Animation  | Framer Motion                                       |
| State      | Zustand (persisted: cart, device, theme)            |
| Icons      | lucide-react                                        |

## Getting started

```bash
# install dependencies
npm install

# start dev server (http://localhost:3000)
npm run dev

# production build + start
npm run build
npm run start

# type checking
npm run typecheck
```

No environment variables are required — the app runs entirely on mock data.

## Project structure

```
src/
├── app/                  # App Router pages, layout, API route, not-found
│   ├── api/search/       # debounced search endpoint
│   ├── products/         # catalog + [slug] product page
│   ├── categories/ account/ checkout/
├── components/           # home/, catalog/, product/, ui/, layout/
├── lib/                  # products (mock data), catalog logic, hooks, utils
├── stores/               # Zustand: cart, device, ui/theme
└── types/                # shared TS types
```

## Deploy

### Vercel (recommended)

1. Push the repository to GitHub/GitLab.
2. In Vercel, click **New Project → Import** the repo.
3. Framework preset is detected automatically (Next.js) — keep defaults.
4. Click **Deploy**. Every subsequent push to `main` triggers a new deployment.

Or with the CLI:

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

### Docker

```bash
# build the image
docker build -t zhyan-digital .

# run it on port 3000
docker run -p 3000:3000 --name zhyan-digital zhyan-digital
```

Then open http://localhost:3000.

The multi-stage `Dockerfile` installs dependencies, runs `next build`, and serves the production build with `next start` on port `3000`.

## Notes

- Product images reference `zhyandigital.ir` storage URLs (configured in `next.config.mjs` `images.remotePatterns`) with a styled gradient fallback tile.
- Cart, selected device, and theme preferences persist in `localStorage`.
- This is a front-end demo: checkout and account actions are mocked and never charge a real payment method.
