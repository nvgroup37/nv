# Narayan-Varchas — E-commerce (Phase 1: Homepage)

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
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
