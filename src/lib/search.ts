import type { Product } from "@/types/catalog";
import { products, productTypeLabel } from "@/data/products";
import { categoryBySlug } from "@/data/categories";

/**
 * Local catalogue search. Weighted token matching over name, keywords,
 * category, subcategory, product type and tags. The public surface
 * (`searchCatalogue`) is what a future server-side search service replaces.
 */

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Light stemming so "pickles" ≈ "pickle", "batters" ≈ "batter". */
const stem = (t: string) => (t.length > 3 && t.endsWith("es") && !t.endsWith("ses") ? t.slice(0, -2) : t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t);
const tokens = (s: string) => norm(s).split(" ").filter(Boolean).map(stem);

interface Indexed {
  product: Product;
  name: string[];
  nameRaw: string;
  keywords: string[];
  meta: string[];
}

const TAG_WORDS: Record<string, string> = {
  bestseller: "bestseller best seller",
  new: "new arrival",
  traditional: "traditional",
  spicy: "spicy hot",
  mild: "mild",
  millet: "millet",
  "ready-to-cook": "ready to cook",
  fresh: "fresh",
  "on-offer": "offer discount",
};

const index: Indexed[] = products.map((p) => {
  const cat = categoryBySlug(p.category);
  const sub = cat?.subcategories.find((s) => s.slug === p.subcategory);
  return {
    product: p,
    name: tokens(p.name),
    nameRaw: norm(p.name),
    keywords: p.searchKeywords.flatMap(tokens),
    meta: [
      ...tokens(cat?.name ?? ""),
      ...tokens(sub?.name ?? ""),
      ...tokens(productTypeLabel(p.productType)),
      ...(p.dietary ? tokens(p.dietary === "vegetarian" ? "veg vegetarian" : "non veg nonveg non vegetarian") : []),
      ...p.tags.flatMap((t) => tokens(TAG_WORDS[t] ?? t)),
    ],
  };
});

const matchTok = (q: string, list: string[]) => {
  let best = 0;
  for (const t of list) {
    if (t === q) return 3;
    if (t.startsWith(q)) best = Math.max(best, 2);
    else if (q.length >= 4 && t.includes(q)) best = Math.max(best, 1);
  }
  return best;
};

export interface SearchHit {
  product: Product;
  score: number;
}

export function searchCatalogue(query: string, pool: Product[] = products): SearchHit[] {
  const q = tokens(query);
  if (!q.length) return pool.map((product) => ({ product, score: 0 }));
  const allowed = new Set(pool.map((p) => p.id));
  const phrase = norm(query);
  const hits: SearchHit[] = [];
  for (const row of index) {
    if (!allowed.has(row.product.id)) continue;
    let score = 0;
    let all = true;
    for (const t of q) {
      const s = Math.max(matchTok(t, row.name) * 4, matchTok(t, row.keywords) * 2, matchTok(t, row.meta));
      if (!s) {
        all = false;
        break;
      }
      score += s;
    }
    if (!all) continue;
    if (row.nameRaw.startsWith(phrase)) score += 6;
    else if (row.nameRaw.includes(phrase)) score += 3;
    hits.push({ product: row.product, score });
  }
  return hits.sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name));
}

export const suggest = (query: string, limit = 6) => searchCatalogue(query).slice(0, limit).map((h) => h.product);
