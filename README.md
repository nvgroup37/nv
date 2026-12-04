# Narayan-Varchas — E-commerce (Phases 1–2: Homepage + Catalogue)

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm test        # catalogue / search / filter unit tests (Vitest)
```

Deploy: import this repo in Vercel (framework auto-detected). Set `NEXT_PUBLIC_SITE_URL` to the live domain.

## What's in Phase 1
Homepage built to the approved design, in order: header (location, search with suggestions, account menu,
wishlist, cart), category nav, 4-slide hero carousel, trust stats, quality process, shop by category,
best sellers (working add-to-cart / wishlist), brand story + why choose us, occasions, delivery service
(pincode prototype), testimonials carousel, FAQ accordion, footer.

Supporting routes so no link is dead: `/products`, `/category/[slug]`, `/search`, `/cart`, `/wishlist`,
`/account`, `/offers`, `/pages/[slug]` (info pages), plus `sitemap.xml` and `robots.txt`.

## Content that MUST be verified before launch
All of these are flagged in code (`demo: true` / `verified: false`):

| Where | File |
| --- | --- |
| Best-seller prices, MRPs, pack sizes, badges | `src/data/products.ts` (`DEMO_COMMERCIALS`) |
| Trust stats (75+, 10,000+, 5+ cities, 100%) | `src/data/site.ts` (`trustStats`) |
| Quality / "No artificial preservatives" claims | `src/data/site.ts` (`qualityClaims`, `whyChoose`) |
| Delivery timelines & refrigerated delivery | `src/data/site.ts` (`deliveryServices`) |
| Testimonials (copied from the design, not real) | `src/data/content.ts` |
| FAQ answers | `src/data/content.ts` |
| Social media URLs (empty → link to Contact page) | `src/data/site.ts` (`site.social`) |

Product **names and categories** (all 75) are the real catalogue.

## Images
`public/images/**` were cropped from the approved design mock-up and AI-upscaled 4× (Real-ESRGAN).
They are placeholders: replace with real product photography (same file names = no code change).

## Architecture / integration points
- `src/data/*` — single source of truth for catalogue and copy (swap for Supabase queries later).
- `src/hooks/useCart.ts`, `useWishlist.ts` — persisted in localStorage via `src/lib/store.ts`;
  components only use the hooks, so Phase 4 can move persistence server-side.
- `src/hooks/useLocation.ts` → `checkServiceability()` — currently does **not** verify delivery;
  plug the courier/serviceability API in here.
- Motion: `components/motion/SmoothScroll.tsx` (Lenis synced to GSAP ticker),
  `RevealOnScroll.tsx` (one batched ScrollTrigger). Both respect `prefers-reduced-motion`.

## Phase 2 — Product discovery
Routes (one reusable template, `components/shop/ListingPage.tsx`):
`/shop`, `/shop/[category]`, `/shop/[category]/[subcategory]`, `/collections/[slug]`.
Old Phase 1 URLs (`/products`, `/category/*`, `/offers`, `/search`) permanently redirect.

- Catalogue: `src/data/products.ts` — all 75 products with subcategory, product type, tags, search keywords.
  Prices, MRPs, pack sizes, badges, popularity and "new" status are **demo** (`pricingIsDemo`, `isDemoData`).
  Stock is never invented (`availability: "unknown"`), so the availability filter stays off until inventory is connected.
  Dietary type is derived from product names only (non-veg pickles = non-veg; gravies & marinades left unset).
- Search: `src/lib/search.ts` — weighted token search over names, Telugu/regional synonyms, category, subcategory, type and tags.
- Filters/sort/pagination: `src/lib/catalog-query.ts` — pure functions, URL-serialisable state, facet counts.
- Collections & promo banners: `src/data/collections.ts` (banner offers are demo — not approved).
- Product photos: 31 placeholder images cropped from the two approved designs, shared across similar products.
  Replace with real photography per product (`image` field in `products.ts`).

## Phase 3 — Product detail pages
`/product/[slug]` — one template, statically generated for all 75 products (`app/product/[slug]/page.tsx`).

- Gallery (`components/product/ProductGallery.tsx`): thumbnails, prev/next, hover zoom, full-screen lightbox, keyboard.
  Only photos of that exact product are shown (`gallery` in `products.ts`); products with one photo get a single-image view.
- Purchase panel: pack-size variants (`variants` — demo extra sizes for Avakaya, Gongura, Chicken), quantity,
  Add to Cart, Buy Now (→ `CHECKOUT_ENTRY_ROUTE`, currently `/cart`; Phase 4 swaps this), wishlist, share.
- Cart lines are now keyed by product **and** variant (`nv-cart-v2`; old carts migrate automatically).
- Delivery checker: `lib/serviceability.ts` — returns `invalid | not-configured | serviceable | unserviceable`.
  It is NOT configured: fill `SERVICEABLE_PINCODES` (or call an API) and set `SERVICEABILITY_CONFIGURED = true`.
- Content: `data/product-details.ts`. Verified facts (ingredients, nutrition, allergens, shelf life, ratings) go in
  `VERIFIED_DETAILS` — empty, so the page shows honest "pending" states. How-to-use/storage text is general guidance
  per product type and is labelled as such. Allergens obvious from the name (peanut, sesame, fish, prawn) are flagged.
- Recommendations: `lib/recommendations.ts` (related, frequently bought together — curated demo for Avakaya).
- Recently viewed: per device (`hooks/useRecentlyViewed.ts`).
- SEO: per-product title/description/canonical/OG, BreadcrumbList + Product JSON-LD.
  `offers` are emitted only for non-demo prices; no ratings are emitted.

## Mobile & tablet
Fully responsive from 360px phones to 1920px desktops (desktop layouts unchanged).
- Header: logo + icon row, full-width search, delivery bar; category strip scrolls sideways. Sticky on desktop only.
- Home: hero stacks photo above text below 1024px with swipe; 3+2 quality steps; 2-column grids; swipeable carousels.
- Shop: filters & categories in a slide-in drawer (`Filters` button with active count), single-row scrolling chips, 2-column grid.
- Product page: thumbnails under the photo, tap-to-fullscreen, 3-up pack sizes, swipeable "bought together",
  and a sticky Add to Cart / Buy Now bar once the main buttons scroll away.
- Verified with `e2e/mobile.py` (no horizontal overflow on 10 pages at 360/390/414/768/1024px).
