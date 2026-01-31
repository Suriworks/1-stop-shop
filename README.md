# 1 Stop Smoke Shop – Website

Website for **1 Stop Smoke Shop** (Colorado Springs), built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Smoke shop theme** – Dark layout with amber accents
- **E-commerce** – Cart, product browsing, checkout flow
- **Responsive** – Mobile, tablet, desktop
- **Products** – Listing, filters, product detail pages
- **Contact** – Form and map (1619 Lashelle Way, Colorado Springs, CO 80906)
- **Stack** – Next.js 14, TypeScript, Tailwind CSS, Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

- `npm run dev` – Development server
- `npm run build` – Production build (static export to `out/`)
- `npm run start` – Production server (if not using static export)
- `npm run lint` – ESLint

## Project structure

```
├── app/              # Next.js app (pages, layout, styles)
├── components/       # React components (Header, Footer, home, products)
├── context/          # Cart context
├── lib/              # Utils, products, email, site-config
├── data/             # products.json, gallery-photos.json
├── api/              # contact.php (for form submissions)
└── public/           # Static assets
```

## Configuration

- **Site details** – Edit `lib/site-config.ts` (address, phone, hours, social, map URLs).
- **Contact form** – Uses `api/contact.php`; set your server to send mail to `contact@shopat1stop.com` or update the script.

## Deployment

- **Static export** – `next build` writes to `out/`. Upload to any static host.
- **Node host** – Use `npm run build` and `npm run start` on a Node host (e.g. Vercel, Railway).

## License

Private / proprietary.
