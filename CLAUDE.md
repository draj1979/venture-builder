# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # Production build
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

No test suite is configured.

## Architecture

This is the marketing website for **Kartavya Technology**, the trade name of **Inferex Pvt Ltd**, a digital transformation company that helps small businesses in India adopt AI. It is a React 19 SPA built with Vite, deployed on Vercel.

**Routing** — `src/App.jsx` defines all routes via `react-router-dom`. Every route is wrapped in `<Layout>`, which renders `Navbar → <main> → Footer → WhatsAppButton`.

**Pages** (`src/pages/`):
- `Home` — hero + partners + 4 featured products
- `Solutions` — full grid of products using `ProductCard`
- `HowItWorks` — adoption steps for a small business
- `About` — company, vision, team and partners
- `Contact` — contact details and Calendly booking

**Product data** — all products are in `src/data/products.js`. Each entry has `name`, `category`, `problem`, `description`, and an optional `url` (without one, the card links to a WhatsApp enquiry). Home features the first 4 entries. Partner names and logos are in `src/data/partners.js`.

**SEO** — the `SEO` component (`src/components/SEO.jsx`) wraps `react-helmet-async`'s `<Helmet>`. Every page renders `<SEO title="..." description="..." canonical="/path" />` for meta tags and Open Graph. The base site URL is hardcoded as `https://www.kartavyatech.com` inside `SEO.jsx`.

**Styling** — plain CSS files colocated with each component/page (e.g. `Navbar.css` alongside `Navbar.jsx`). Global styles and CSS variables (colors, spacing) live in `src/index.css`. No CSS framework or preprocessor is used.

**Deployment** — `vercel.json` configures a catch-all rewrite to `index.html` for client-side routing. Deployments go to Vercel automatically on push to `main`.
