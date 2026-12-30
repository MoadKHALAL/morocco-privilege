# Morocco Privilege front end

Next.js (App Router), Tailwind CSS 4, Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- Prices, airports, excursions: `lib/site.ts`. FAQ and legal text: `data/`.
- Media: `public/media/` (optimised). Untouched downloads: `../assets-original/`.
- Audit and sitemap: `../docs/`.

## Before replacing the live WordPress site
- **Payment is not connected.** The checkout at `/book/` writes an email. Set `NEXT_PUBLIC_PAYMENT_ENDPOINT` to a server endpoint that accepts the order as JSON, recalculates the price, and returns `{ "url": "…" }` of the payment page. Checkout rules are in `lib/checkout.ts`. Online payment, accounts and dashboard stay in WooCommerce until wired to its API.
- Deploying this on the main domain takes checkout and login offline. Move WordPress to a subdomain first, or connect the API.
- Resolve every `CONFIRM` comment in `lib/`.
- Analytics and the Meta pixel from the current site are not carried over. Add them with consent.
