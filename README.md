# Bloomingdew

Lagos handcrafted luxury womenswear. This is the new Bloomingdew storefront: Next.js App Router, TypeScript, and Tailwind, built from the Zaria Bubu and Sade Bubu studio catalog and updated with the December 2026 website audit fixes.

Tagline: **Wear the feeling.**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript

## Environment variables

Copy `.env.example` to `.env.local` when you are ready. None of these are required to preview the shop.

| Variable | Purpose |
| --- | --- |
| `PAYSTACK_SECRET_KEY` | Paystack secret key for live NGN checkout |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key |
| `SQUARE_ACCESS_TOKEN` | Square access token for diaspora card checkout |
| `NEXT_PUBLIC_SQUARE_APPLICATION_ID` | Square application id |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement id |
| `NEXT_PUBLIC_TIKTOK_PIXEL_ID` | TikTok pixel id |

Without payment keys, checkout records a stub order so the flow can be reviewed. Live Paystack and Square charges still need to be wired, then tested with one low-value order each.

## Catalog

The catalog lives in `src/data/products.json`. It lists Zaria Bubu in 15 colours and Sade Bubu in 5 colours, using the latest studio photos and the Sade videos. Prices are the replica catalog prices (`$119`) and were not invented or changed.

Product URLs are readable slugs, for example `/products/zaria-bubu-gold`. Old numeric URLs such as `/products/106` redirect to the slug.

## Shipping rates

Checkout now shows a shipping price and delivery window. The amounts in `src/config/shipping-rates.ts` are **placeholders** for GIG (Nigeria) and DHL (international). `SHIPPING_RATES_CONFIRMED` is `false` until the founder confirms the real rate cards.

## Founder input still needed

See `FOUNDER_INPUT.md` for the items that cannot be finished in code: confirmed carrier rates, founder name and bio, model measurements, real reviews, reshoot footage, WhatsApp number choice, and the size-exchange decision.

## Audit fixes in this build

- Shipping priced at checkout by Nigerian GIG zone and DHL international zone
- Postal code optional; required State/Region field; full country list
- Working `/cart` page
- Size chart uses **Bust**, covers sizes 8–20, with unconfirmed measurements marked
- Product pages include shipping and returns, made-to-order lead time, WhatsApp order button, reviews structure, model-fit placeholders, video slots, and image zoom
- Founder and craft story sections with clearly marked placeholders
- Homepage video slot using existing Sade studio footage
- Analytics event hooks for cart and checkout
- SEO metadata, sitemap, robots, and product schema
- Spam protection on custom and contact forms
- Abandoned-checkout capture stub
