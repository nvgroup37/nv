import type { CategorySlug, Product, ProductCommercials } from "@/types/catalog";

/**
 * Master catalogue — 75 products supplied by the business.
 * Names and categories are real. Prices, pack sizes and badges are NOT supplied
 * yet; any shown in the UI come from DEMO_COMMERCIALS below and are flagged
 * `verified: false`. Do not publish them as real prices.
 */
const catalogue: Record<CategorySlug, string[]> = {
  "gravy-bases-sauces": [
    "Yellow Gravy Base",
    "Red Gravy Base",
    "White Gravy Base",
    "Green Gravy Base",
    "Multi South Indian Gravy Base",
    "Korma Gravy Base",
    "Malabar Gravy Base",
    "Salan Gravy Base",
    "Butter Gravy Sauce",
    "Shahi Gravy Sauce",
    "Hyderabad Gravy Sauce",
    "Afghani Gravy Sauce",
    "Kadai Gravy Sauce",
    "Pulusu Gravy Sauce",
    "Onion Tomato Gravy Sauce",
  ],
  marinades: [
    "Grilled Marinade",
    "Tandoori Marinade",
    "Thecha Marinade",
    "Tikka Marinade",
    "Achari Tikka Marinade",
    "Hyderabad Biryani Marinade",
    "Zafrani Biryani Marinade",
  ],
  "veg-pickles": [
    "Tomato Pickle",
    "Gongura Pickle",
    "Lemon Pickle",
    "Mango Allam Pickle",
    "Avakaya Mango Pickle",
    "Amla Pickle",
    "Mix Veg Pickle",
  ],
  "non-veg-pickles": [
    "Chicken Pickle",
    "Natu Kodi Pickle",
    "Chicken Boneless Pickle",
    "Mutton Boneless Pickle",
    "Bocha / Rohu Fish Pickle",
    "Koramenu Fish Pickle",
    "Salmon Fish Pickle",
    "Pandugappa Fish Pickle",
    "Tuna Fish Pickle",
    "Prawn Pickle",
  ],
  "karam-podi": [
    "Nalla Karam Podi",
    "Kandi Podi",
    "Karivepaku Karam Podi",
    "Nuvvula Karam Podi",
    "Palli Karam Podi",
    "Munaga Aaku Karam Podi",
  ],
  "instant-foods-premixes": [
    "Millet Sambar Rice",
    "Millet Khichidi",
    "Sambar Rice",
    "Veg Rice Khichidi",
    "Upma",
    "Rice Plain Pongal",
    "Millet Plain Pongal",
    "Rava Kesari",
    "Semya Payasam",
    "Pesarattu Mix",
    "Idiyappam Mix",
    "Ragi Idiyappam Mix",
    "Appam Mix",
    "Millet Appam Mix",
    "Sambar Premix",
    "Green Gravy Premix",
  ],
  "idli-dosa-batters": [
    "Plain Rice Dosa Batter",
    "Red Rice Dosa Batter",
    "Black Rice Dosa Batter",
    "Brown Rice Dosa Batter",
    "Brown Rice Idli Dosa Batter",
    "Millet Rice Idli Dosa Batter",
    "Millet Dosa Batter",
    "Rava Idli Batter",
    "Ragi Idli Batter",
    "Thate Idli Batter",
    "Millet Thate Idli Batter",
    "Chennai Idly Batter",
    "Kanchipuram Idli Batter",
    "Millet Idli Batter",
  ],
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** DEMO pricing for the Best Sellers showcase only — replace with verified data. */
const DEMO_COMMERCIALS: Record<string, ProductCommercials & { badge?: Product["badge"]; image: string; imageAlt: string }> = {
  "avakaya-mango-pickle": {
    price: 299, mrp: 340, packSize: "250 g", verified: false, badge: "Bestseller",
    image: "/images/products/avakaya-mango-pickle.webp",
    imageAlt: "Jar of Avakaya mango pickle beside a bowl of the pickle",
  },
  "gongura-pickle": {
    price: 299, mrp: 340, packSize: "250 g", verified: false, badge: "Discount",
    image: "/images/products/gongura-pickle.webp",
    imageAlt: "Bowl of dark red Gongura pickle",
  },
  "chicken-pickle": {
    price: 349, packSize: "250 g", verified: false, badge: "Popular",
    image: "/images/products/chicken-pickle.webp",
    imageAlt: "Plate of spicy chicken pickle pieces",
  },
  "hyderabad-gravy-sauce": {
    price: 249, packSize: "200 g", verified: false, badge: "Bestseller",
    image: "/images/products/hyderabad-gravy-sauce.webp",
    imageAlt: "Jar of Hyderabad gravy sauce with a bowl of curry",
  },
  "tandoori-marinade": {
    price: 229, mrp: 260, packSize: "200 g", verified: false, badge: "Discount",
    image: "/images/products/tandoori-marinade.webp",
    imageAlt: "Tandoori marinade jar with marinated chicken",
  },
  "sambar-premix": {
    price: 199, packSize: "200 g", verified: false, badge: "New",
    image: "/images/products/sambar-premix.webp",
    imageAlt: "Bowl of sambar made from premix",
  },
};

export const products: Product[] = (Object.keys(catalogue) as CategorySlug[]).flatMap((category) =>
  catalogue[category].map((name) => {
    const slug = slugify(name);
    const demo = DEMO_COMMERCIALS[slug];
    return {
      id: slug,
      slug,
      name,
      category,
      ...(demo && {
        image: demo.image,
        imageAlt: demo.imageAlt,
        badge: demo.badge,
        commercials: { price: demo.price, mrp: demo.mrp, packSize: demo.packSize, verified: demo.verified },
      }),
    } satisfies Product;
  }),
);

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const productCount = (category: CategorySlug) => products.filter((p) => p.category === category).length;

/** Order follows the approved design. */
export const bestSellerSlugs = [
  "avakaya-mango-pickle",
  "gongura-pickle",
  "chicken-pickle",
  "hyderabad-gravy-sauce",
  "tandoori-marinade",
  "sambar-premix",
];

export const bestSellers = bestSellerSlugs.map((s) => productBySlug(s)!).filter(Boolean);

export const searchProducts = (q: string) => {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return products.filter((p) => p.name.toLowerCase().includes(t) || p.category.replace(/-/g, " ").includes(t));
};

export const discountPercent = (c?: ProductCommercials) =>
  c?.mrp && c.mrp > c.price ? Math.round(((c.mrp - c.price) / c.mrp) * 100) : 0;
