import type { CategorySlug, Product } from "@/types/catalog";
import { productBySlug, products } from "@/data/products";

/**
 * Recommendation engine (local, rule-based). Swap for a server/ML service
 * later without touching the components.
 */

/** DEMO curated "Frequently Bought Together" — pending business approval. */
const FBT_OVERRIDES: Record<string, string[]> = {
  "avakaya-mango-pickle": ["nalla-karam-podi", "gongura-pickle", "plain-rice-dosa-batter"],
};

/** Complementary categories for rule-based pairing. */
const COMPLEMENTS: Record<CategorySlug, CategorySlug[]> = {
  "veg-pickles": ["karam-podi", "idli-dosa-batters"],
  "non-veg-pickles": ["veg-pickles", "karam-podi"],
  "karam-podi": ["idli-dosa-batters", "veg-pickles"],
  "idli-dosa-batters": ["karam-podi", "veg-pickles"],
  "gravy-bases-sauces": ["marinades", "gravy-bases-sauces"],
  marinades: ["gravy-bases-sauces", "marinades"],
  "instant-foods-premixes": ["karam-podi", "veg-pickles"],
};

const byPopularity = (a: Product, b: Product) => (a.popularityRank ?? 999) - (b.popularityRank ?? 999);
const priced = (p: Product) => p.price !== undefined;

export function frequentlyBoughtTogether(p: Product, n = 2): Product[] {
  const curated = FBT_OVERRIDES[p.slug]?.map(productBySlug).filter((x): x is Product => !!x && x.id !== p.id);
  if (curated?.length) return curated.slice(0, 3);
  const picks: Product[] = [];
  for (const cat of COMPLEMENTS[p.category]) {
    const c = products.filter((x) => x.category === cat && x.id !== p.id && priced(x) && !picks.includes(x)).sort(byPopularity)[0];
    if (c) picks.push(c);
    if (picks.length >= n) break;
  }
  return picks;
}

/** "You May Also Like": same subcategory → same category → complements → bestsellers. */
export function relatedProducts(p: Product, n = 10): Product[] {
  const seen = new Set([p.id]);
  const out: Product[] = [];
  const push = (list: Product[]) => {
    for (const x of list) {
      if (out.length >= n) return;
      if (!seen.has(x.id)) {
        seen.add(x.id);
        out.push(x);
      }
    }
  };
  push(products.filter((x) => x.subcategory === p.subcategory && x.category === p.category).sort(byPopularity));
  push(products.filter((x) => x.category === p.category).sort(byPopularity));
  push(products.filter((x) => COMPLEMENTS[p.category].includes(x.category)).sort(byPopularity));
  push(products.filter((x) => x.tags.includes("bestseller")).sort(byPopularity));
  return out;
}
