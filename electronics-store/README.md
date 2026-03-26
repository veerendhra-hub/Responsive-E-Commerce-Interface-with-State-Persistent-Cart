# NexaTech — Responsive E‑Commerce UI (Persistent Cart)

Production-style **single-page app** (Vite + React 18 + Tailwind + Heroicons) with a **Zustand cart persisted to `localStorage`**, **TanStack Query** over local JSON, **React Router** routes, **Framer Motion** motion, **react-hot-toast** feedback, **dark mode** (class + `localStorage`), **PWA manifest + service worker stub**, and **SEO** via `react-helmet-async`. Deploy to **Vercel** or **Netlify** using the included config files.

## Install & run

```bash
cd electronics-store
npm install
npm run dev
```

- **Dev:** [http://localhost:5173](http://localhost:5173)  
- **Production build:** `npm run build` → static output in `dist/`  
- **Preview build:** `npm run preview`  
- **Lint:** `npm run lint`

## Live preview (iframe)

After you deploy (or while `npm run dev` is running on your machine), embed:

```html
<iframe
  title="NexaTech store preview"
  src="https://YOUR_VERCEL_OR_NETLIFY_URL"
  width="100%"
  height="640"
  style="border:0;border-radius:16px;box-shadow:0 12px 40px rgba(15,23,42,0.12)"
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
></iframe>
```

Replace `YOUR_VERCEL_OR_NETLIFY_URL` with your deployment URL, or use `http://localhost:5173` for local demos (some hosts block iframing localhost; opening the URL directly always works).

**Screenshots:** run the app and capture Home (hero + grid), Product detail (zoom), Cart drawer (checkout), and dark mode — or use the iframe above for a live embed in docs.

## Features

| Area | Behavior |
|------|----------|
| **Navbar** | Logo, synced search, cart icon with **live badge count**, dark toggle, links; **hamburger** + mobile search on small screens. |
| **Hero** | **3-slide** promo carousel with **auto-advance**, dots, and prev/next (desktop). |
| **Catalog** | **12** electronics-style products from `src/data/products.json`; **Load more** in chunks of 6. |
| **Product detail** | Route `/product/:id`: **zoomable** image lightbox, qty selector, add to cart, **related** items (same category). |
| **Cart drawer** | Slide-over: line items with **± qty**, remove, **subtotal**, **Checkout** → mock **Stripe**-style form; link to full **Cart** page. |
| **Cart page** | `/cart` — same persistence; **Open checkout** opens drawer + checkout step. |
| **Search & filters** | **Name** search (navbar + catalog bar), **category** + **price band** filters. |
| **Persistence** | Cart: `nexatech-cart-storage`. Theme: `nexatech-theme` + early `<script>` in `index.html` to reduce flash. |
| **UX** | Toasts on add/remove, **skeletons**, **error boundary**, glass/neu accents, blue/gray theme. |

## State persistence (cart & theme)

- **Cart:** `src/store/cartStore.js` uses **Zustand** `persist` with `name: 'nexatech-cart-storage'` and `partialize: (state) => ({ items: state.items })`. Each line stores `id`, `title`, `price`, `image`, and `quantity`, so **reloads keep prices, images, and counts** in sync with the navbar badge (`getCount()`).
- **Theme:** `src/store/themeStore.js` persists `{ dark }` and toggles the `dark` class on `<html>`. **`index.html`** reads the same storage key shape (`nexatech-theme` → `state.dark`) **before** React hydrates to avoid a light flash.

## Responsive breakpoints (Tailwind)

- **Default:** mobile-first (single column, full-width drawer, stacked hero).  
- **`sm` (640px):** 2-column product grid, more horizontal room.  
- **`md` (768px):** desktop nav visible; search in navbar; hero two columns.  
- **`lg` (1024px):** 3-column grid, wider max width (`max-w-7xl`).

Extend in `tailwind.config.js` (`theme.extend`).

## Extending to a real API

1. Replace `fetchProducts` / `fetchProductById` in `src/hooks/useProducts.js` with `fetch('/api/...')` or your SDK.  
2. Keep the same **shape** as `products.json` or map the response in the query function.  
3. For **Stripe**, install `@stripe/stripe-js` + `@stripe/react-stripe-js`, add a **backend** that creates PaymentIntents, and swap the mock fields in `CheckoutForm.jsx` for `Elements` + `PaymentElement`.  
4. Point **environment** variables via Vite (`import.meta.env.VITE_*`) and your host’s dashboard.

## Deploy

- **Vercel:** connect repo; framework **Vite**; `vercel.json` rewrites SPA routes to `index.html`.  
- **Netlify:** `netlify.toml` sets `publish = "dist"` and SPA redirect.

## Project structure

```
electronics-store/
├── public/
│   ├── favicon.svg
│   ├── manifest.json          # PWA manifest
│   └── sw.js                  # Service worker stub (prod register in main.jsx)
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx
│   │   ├── CheckoutForm.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Layout.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── ProductImageZoom.jsx
│   │   ├── SearchAndFilter.jsx
│   │   └── Seo.jsx
│   ├── data/
│   │   └── products.json
│   ├── hooks/
│   │   └── useProducts.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Products.jsx
│   ├── store/
│   │   ├── cartStore.js
│   │   ├── themeStore.js
│   │   └── uiStore.js
│   ├── utils/
│   │   └── format.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── netlify.toml
├── vercel.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## License

MIT — demo storefront; product images are from [Unsplash](https://unsplash.com) (hotlinked for the demo).
