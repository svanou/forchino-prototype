# Guillermo Forchino — direct-to-collector prototype

An independent product exploration of a direct-to-collector digital home for a contemporary artist, built as a working application for a private recruitment presentation to Art&Co (The Honourable Merchants Group).

> **Independent concept.** Not commissioned, endorsed or affiliated with Guillermo Forchino, his studio, Art&Co or THMG. Artist facts come from the biography and catalogue published on forchino.com (researched December 2026). Every product edition, price of an edition, collector, order, certificate and metric is fictional and labelled as demonstration data in the interface.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npx tsc --noEmit`.

No API keys, paid services or network calls are needed at runtime (fonts are fetched by `next/font` at build time). All state lives in the browser (`localStorage`, key `forchino-prototype-v1`).

## Three-minute demo

Press **`.`** anywhere (or the small *Prototype · Demo* control, bottom left) to open presentation mode, then a number key:

| Key | Shortcut |
| --- | --- |
| 1 | Discover the artist |
| 2 | Explore the archive |
| 3 | Discover the next release (registration state) |
| 4 | Open public sales |
| 5 | Simulate a purchase (reserves a piece, opens a pre-filled checkout at the payment step) |
| 6 | View my collection |
| 7 | Open the operations dashboard |
| 8 | Simulate a sold-out release |
| 9 | View the product strategy (`/concept`) |
| 0 | Reset the demonstration |

The panel also switches between the eight release states (announcement, registration, private access, public sale, last three pieces, sold out, payment failure, successful purchase), runs the **two collectors / last piece** race simulation, and toggles the **analytics debug overlay**. `Shift + H` hides or restores all demo controls.

Suggested path: `1` → `2` → open *Explore with the Studio* in the archive → `3` → `4` → Acquire → checkout (try Brazil, an invalid postcode, *Demo: expire now*, a declined payment, then retry) → *Welcome to the collection* → `6` → certificate → `7` → Live drop → *Simulate payment provider failure* → diagnose → recover → `8` → `9` → `0`.

## What is in it

| Area | Routes |
| --- | --- |
| Public site | `/`, `/artist`, `/works`, `/works/[slug]`, `/series/[slug]`, `/stories`, `/exhibitions` |
| Commerce | `/collect`, `/releases`, `/releases/the-golfer-studio-edition-01`, `/cart`, `/checkout`, `/confirmation` |
| Collector | `/account`, `/account/collection`, `/account/certificates` |
| Operations | `/studio`, `/studio/live`, `/studio/releases`, `/studio/orders`, `/studio/analytics` |
| Strategy | `/concept` (not linked from the main navigation) |

- **Archive**: 24 works across the five series, editorial / gallery / timeline views, search, filters by series, year, material and availability, favourites, all persisted in the URL. Sold and archive works stay discoverable.
- **Three acquisition journeys**: fine art by enquiry (contextual enquiry sheet with viewing, advisor and shipping requests), the limited edition drop, and a clearly speculative *objects* category.
- **Signature drop**: *The Golfer — Studio Edition No. 01* (fictional: 100 pieces, €950, one per collector, 6–8 weeks). Reveal, story, details, acquire panel with a 100-cell inventory grid, sticky mobile purchase bar, release timeline, and a preserved sold-out page with waiting list.
- **Checkout**: guest or collector account, country, address validation per country, insured / white-glove delivery by zone, estimated taxes and duties, payment simulation (no card fields at all). Edge cases: invalid address, unsupported destination, declined payment, expired reservation, sold out, successful retry.
- **Collector account**: welcome, collection, invitations, orders and shipping progress, saved works, communication preferences, piece detail with care notes and a registry-based ownership-transfer walkthrough (no blockchain), and watermarked demonstration certificates.
- **Studio**: executive overview (all KPIs derived from one order ledger, with live consistency checks), live drop monitor with an incident and recovery drill, release creation / scheduling / preview / publish / pause, launch readiness checklist, searchable orders with status updates and simulated refunds, analytics with a GA4-ready event taxonomy.
- **Explore with the Studio**: a local, rule-based discovery search over structured catalogue data. It is not connected to any AI service and only returns existing entries.
- **Language and currency**: English / French, EUR / CHF / USD / GBP with demonstration rates (charged in EUR), both persisted.

## Imagery

Artwork photography is **not** reproduced by default, because image rights were not cleared. Each work is shown with an original, generated *concept plate* (SVG, `src/components/art/ArtworkPlate.tsx`) — an interpretive illustration, clearly labelled, never a copy of a work.

If image use is authorised for a private presentation, set `NEXT_PUBLIC_IMAGE_MODE=official` (see `.env.example`). The nine works in the published shop then load the artist’s own photographs directly from forchino.com’s CDN (hot-linked, not re-hosted), with a credit, falling back to the plate if an image fails.

## Data and sources

`src/lib/data/` is a structured local catalogue:

- `artist.ts`, `series.ts`, `exhibitions.ts` — verified facts from forchino.com.
- `artworks.ts` — titles, series and years from the site; dimensions, most materials and some years are **demo** values. Every value carries a `source` (`verified`, `listed`, `demo`) and the UI marks non-verified values with † (demo) or * (listed price).
- `catalogue.ts` — editions, offers and products. Fine-art prices are the listed shop prices; edition runs and remaining counts are demo values. The Studio Edition and objects are fictional.
- `drop-seed.ts`, `collector.ts`, `shipping.ts` — simulated launch data, fictional collector, demo tax and shipping rules.
- `stories.ts` — original editorial copy built on published facts, each with a note on its basis. No artist quotation is invented (the only quoted phrase, Cennini read “as if it were a novel”, is from the published biography).

The Paris retrospective figure of 124 sculptures comes from the project brief.

## Architecture

```
src/
  app/                    App Router routes (server pages + client views)
  components/
    art/                  ArtworkPlate (SVG), ArtworkImage, cards, Studio explorer
    commerce/             Enquiry sheet
    account/              Collection hook, certificate
    studio/               Shell, KPIs, charts, launch checklist
    demo/                 Presentation panel, race simulation, analytics overlay
    site/ ui/             Navigation, footer, primitives
  lib/
    types.ts              Artist, Artwork, Series, Edition, Offer, Release, Product,
                          Inventory, Reservation, Collector, Order, Certificate,
                          Exhibition, AnalyticsEvent
    commerce/adapter.ts   CommerceAdapter interface (the only API the UI uses)
    commerce/mock-adapter.ts  Local adapter with latency, reservations, payments
    commerce/inventory.ts Pure inventory maths shared by storefront and Studio
    commerce/ledger.ts    Reservation rules used by the race simulation
    studio-metrics.ts     Every dashboard figure, derived from one order ledger
    analytics.ts          track() → window.dataLayer (GA4 event names)
    store/                Zustand store with localStorage persistence
    i18n.ts currency.ts search.ts demo.ts
```

Key decisions:

- **Artwork ≠ Edition ≠ Offer.** The archive is permanent; editions are physical interpretations; offers carry price, channel (`enquiry`, `direct`, `release`), territories and timing.
- **Commerce behind an adapter.** Swap `mockAdapter` for a Shopify Storefront API adapter without touching UI components.
- **One ledger, many views.** Storefront stock, checkout, account and every Studio chart read the same order data, so numbers always agree. At the default *public sale* scenario: 12,450 visitors, 1,240 registered, 87 sold, 13 available, €82,650 revenue, €950 AOV, 87% sell-through, 6 failed payments, 87 pending fulfilment.
- **Enquiries are not conversions.** `submit_enquiry` sits in a separate relationship group from purchase events.

## Production integration recommendations

1. **Inventory must be server-side.** The browser simulation demonstrates behaviour only and offers no protection. Implement reservations and the final decrement in one database transaction (row lock or atomic conditional update), with reservation TTLs swept server-side, idempotency keys on checkout, and reconciliation from payment webhooks.
2. **Commerce**: Shopify (Storefront API + Checkout, Markets for currencies and duties) behind the existing `CommerceAdapter`; or Shopify Buy Button behind the current Webflow site for a first release. See `/concept` for the comparison.
3. **Payments and tax**: let the provider (Shopify Payments / Stripe) handle SCA, duties and VAT; never collect card data in custom UI.
4. **Queueing for drops**: a waiting room or rate limiter in front of checkout at opening time, and load testing to at least 10× expected peak.
5. **Analytics**: load GTM with consent mode, map the existing `dataLayer` events to GA4, and send purchases server-side as well.
6. **CRM**: sync registrations, waitlist and enquiries to a CRM (e.g. Klaviyo or HubSpot) with explicit consent.
7. **Certificates and provenance**: a studio-owned registry with signed PDF certificates; transfers verified by the studio.
8. **Images**: rights-cleared photography through `next/image` with responsive sizes and AVIF/WebP.

## Deployment

Ready for Vercel (`npm run build` produces a fully static prerender for every route). Do not deploy publicly without explicit permission: the site is marked `noindex` and `robots.txt` disallows crawling, but a public URL would still expose a concept that uses a real artist’s name.

## Verification performed

- `npx tsc --noEmit` (strict) — clean
- `npm run lint` — clean
- `npm run build` — 56 static pages, no errors
- Automated crawl of all routes at 1440, 390 and 320 px — no console errors, no horizontal overflow, no dead internal links
- Scripted journeys: purchase with validation errors, unsupported destination, expired reservation, decline and retry, confirmation with edition 88, Studio totals updated (€83,600) with all consistency checks passing, certificate issued, sold-out and waiting list, race simulation, shortcuts 5 and 0, French and CHF persistence, URL filters, discovery search
