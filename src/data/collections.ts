import type { Product } from "@/types/catalog";
import { products } from "./products";

/**
 * Data-driven collections. Each one is either an explicit product list or a
 * rule. All membership below is DEMO curation pending business approval.
 */
export interface Collection {
  slug: string;
  title: string;
  description: string;
  cta?: { label: string; href: string };
  /** Shown when the collection has no products yet. */
  emptyMessage?: string;
  select: (all: Product[]) => Product[];
}

const ids = (list: string[]) => (all: Product[]) => list.map((id) => all.find((p) => p.id === id)).filter((p): p is Product => !!p);

export const collections: Collection[] = [
  {
    slug: "best-sellers",
    title: "Best Sellers",
    description: "Our most loved products.",
    select: (all) => all.filter((p) => p.tags.includes("bestseller")).sort((a, b) => (a.popularityRank ?? 99) - (b.popularityRank ?? 99)),
  },
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    description: "The latest additions to the Narayan-Varchas range.",
    select: (all) => all.filter((p) => p.tags.includes("new")),
  },
  {
    slug: "popular-pickles",
    title: "Popular Pickles",
    description: "Veg and non-veg pickles our customers reach for first.",
    select: ids(["avakaya-mango-pickle", "gongura-pickle", "chicken-pickle", "mango-allam-pickle", "natu-kodi-pickle", "prawn-pickle", "lemon-pickle"]),
  },
  {
    slug: "andhra-favorites",
    title: "Traditional Andhra Favourites",
    description: "Classic flavours from Telugu kitchens.",
    select: ids(["avakaya-mango-pickle", "gongura-pickle", "natu-kodi-pickle", "nalla-karam-podi", "kandi-podi", "pulusu-gravy-sauce", "pesarattu-mix"]),
  },
  {
    slug: "millet-collection",
    title: "Millet Collection",
    description: "Batters, meals and mixes made with millets.",
    select: (all) => all.filter((p) => p.tags.includes("millet")),
  },
  {
    slug: "ready-to-cook",
    title: "Ready-to-Cook Essentials",
    description: "Gravy bases, sauces and marinades that save time in the kitchen.",
    select: (all) => all.filter((p) => p.tags.includes("ready-to-cook")),
  },
  {
    slug: "fresh-batters",
    title: "Fresh Batters",
    description: "Idli and dosa batters, delivered chilled where available.",
    select: (all) => all.filter((p) => p.productType === "batter"),
  },
  {
    slug: "offers",
    title: "Offers & Promotions",
    description: "Products currently priced below MRP.",
    select: (all) => all.filter((p) => p.tags.includes("on-offer")),
  },
  {
    slug: "combo-packs",
    title: "Combo Packs",
    description: "Curated combinations of our favourites.",
    emptyMessage: "Combo packs are being put together and will be available soon.",
    select: () => [],
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);
export const collectionProducts = (c: Collection) => c.select(products);

/** Promotional banners on listing pages. DEMO offers — not approved by the business yet. */
export const promoBanners = {
  demo: true,
  main: {
    eyebrow: "Authentic Pickles & Gravies",
    headline: "Flat 10% OFF",
    text: "Bring home the traditional flavours of India",
    cta: { label: "Shop Now", href: "/collections/offers" },
    image: "/images/banners/pickles-gravies.webp",
    imageAlt: "Narayan-Varchas pickle jars with mangoes, chillies, garlic and spices",
  },
  side: {
    eyebrow: "Combo Packs",
    headline: "Save More",
    text: "Perfect for your kitchen",
    cta: { label: "View Combos", href: "/collections/combo-packs" },
    image: "/images/banners/combo-packs.webp",
    imageAlt: "Two Narayan-Varchas jars with chillies and lemon on a navy background",
  },
};
