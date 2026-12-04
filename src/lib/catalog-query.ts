import type { Product, ProductTag, ProductType } from "@/types/catalog";
import { searchCatalogue } from "./search";

/* ── State ─────────────────────────────────────────────────────────────── */

export type SortKey = "relevance" | "popularity" | "price-asc" | "price-desc" | "newest" | "name-asc" | "name-desc";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "popularity", label: "Popularity" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest Arrivals" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
];

export type ChipKey = "all" | "veg" | "non-veg" | "bestseller" | "new" | "spicy" | "mild" | "ready-to-cook" | "instant" | "batter" | "on-offer";

export const CHIPS: { key: ChipKey; label: string; test: (p: Product) => boolean }[] = [
  { key: "all", label: "All", test: () => true },
  { key: "veg", label: "Veg", test: (p) => p.dietary === "vegetarian" },
  { key: "non-veg", label: "Non-Veg", test: (p) => p.dietary === "non-vegetarian" },
  { key: "bestseller", label: "Bestseller", test: (p) => p.tags.includes("bestseller") },
  { key: "new", label: "New Arrivals", test: (p) => p.tags.includes("new") },
  { key: "spicy", label: "Spicy", test: (p) => p.tags.includes("spicy") },
  { key: "mild", label: "Mild", test: (p) => p.tags.includes("mild") },
  { key: "ready-to-cook", label: "Ready to Cook", test: (p) => p.tags.includes("ready-to-cook") },
  { key: "instant", label: "Instant Food", test: (p) => p.productType === "instant-food" },
  { key: "batter", label: "Batter", test: (p) => p.productType === "batter" },
  { key: "on-offer", label: "On Offer", test: (p) => p.tags.includes("on-offer") },
];

export const PAGE_SIZE = 24;

export interface CatalogState {
  q: string;
  types: ProductType[];
  diet: ("vegetarian" | "non-vegetarian")[];
  tags: ProductTag[];
  sizes: string[];
  min?: number;
  max?: number;
  chip: ChipKey;
  sort: SortKey;
  page: number;
  view: "grid" | "list";
}

export const emptyState = (): CatalogState => ({
  q: "",
  types: [],
  diet: [],
  tags: [],
  sizes: [],
  chip: "all",
  sort: "relevance",
  page: 1,
  view: "grid",
});

const list = (v: string | null) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);
const num = (v: string | null) => (v && /^\d+$/.test(v) ? Number(v) : undefined);

const TYPES: ProductType[] = ["gravy-base", "gravy-sauce", "marinade", "pickle", "karam-podi", "instant-food", "batter"];
const TAGS: ProductTag[] = ["bestseller", "new", "traditional", "spicy", "mild", "millet", "ready-to-cook", "fresh", "on-offer"];

/** Parse + validate URL params (invalid values are dropped, never trusted). */
export function parseState(sp: URLSearchParams | Record<string, string | string[] | undefined>): CatalogState {
  const get = (k: string) => {
    if (sp instanceof URLSearchParams) return sp.get(k);
    const v = sp[k];
    return Array.isArray(v) ? v[0] ?? null : v ?? null;
  };
  const s = emptyState();
  s.q = (get("q") ?? "").slice(0, 80);
  s.types = list(get("type")).filter((t): t is ProductType => TYPES.includes(t as ProductType));
  s.diet = list(get("diet")).filter((d): d is CatalogState["diet"][number] => d === "vegetarian" || d === "non-vegetarian");
  s.tags = list(get("tag")).filter((t): t is ProductTag => TAGS.includes(t as ProductTag));
  s.sizes = list(get("size")).slice(0, 10);
  s.min = num(get("min"));
  s.max = num(get("max"));
  const chip = get("chip");
  s.chip = CHIPS.some((c) => c.key === chip) ? (chip as ChipKey) : "all";
  const sort = get("sort");
  s.sort = SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortKey) : "relevance";
  s.page = Math.max(1, num(get("page")) ?? 1);
  s.view = get("view") === "list" ? "list" : "grid";
  return s;
}

export function serializeState(s: CatalogState): string {
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  if (s.types.length) p.set("type", s.types.join(","));
  if (s.diet.length) p.set("diet", s.diet.join(","));
  if (s.tags.length) p.set("tag", s.tags.join(","));
  if (s.sizes.length) p.set("size", s.sizes.join(","));
  if (s.min !== undefined) p.set("min", String(s.min));
  if (s.max !== undefined) p.set("max", String(s.max));
  if (s.chip !== "all") p.set("chip", s.chip);
  if (s.sort !== "relevance") p.set("sort", s.sort);
  if (s.page > 1) p.set("page", String(s.page));
  if (s.view !== "grid") p.set("view", s.view);
  const out = p.toString().replace(/%2C/g, ",");
  return out ? `?${out}` : "";
}

/* ── Filtering ─────────────────────────────────────────────────────────── */

type Group = "types" | "diet" | "tags" | "sizes" | "price" | "chip";

const passes = (p: Product, s: CatalogState, skip?: Group) => {
  if (skip !== "types" && s.types.length && !s.types.includes(p.productType)) return false;
  if (skip !== "diet" && s.diet.length && (!p.dietary || !s.diet.includes(p.dietary))) return false;
  if (skip !== "tags" && s.tags.length && !s.tags.every((t) => p.tags.includes(t))) return false;
  if (skip !== "sizes" && s.sizes.length && (!p.packSize || !s.sizes.includes(p.packSize))) return false;
  if (skip !== "price") {
    if (s.min !== undefined && (p.price === undefined || p.price < s.min)) return false;
    if (s.max !== undefined && (p.price === undefined || p.price > s.max)) return false;
  }
  if (skip !== "chip" && s.chip !== "all" && !CHIPS.find((c) => c.key === s.chip)!.test(p)) return false;
  return true;
};

const sorters: Record<Exclude<SortKey, "relevance">, (a: Product, b: Product) => number> = {
  popularity: (a, b) => (a.popularityRank ?? 999) - (b.popularityRank ?? 999),
  "price-asc": (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
  "price-desc": (a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity),
  newest: (a, b) => (b.arrivalOrder ?? 0) - (a.arrivalOrder ?? 0),
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
};

export interface QueryResult {
  items: Product[];
  total: number;
  page: number;
  pageCount: number;
  from: number;
  to: number;
  /** Facet counts computed with every *other* filter applied. */
  facets: {
    types: Record<string, number>;
    diet: Record<string, number>;
    tags: Record<string, number>;
    sizes: Record<string, number>;
    chips: Record<string, number>;
  };
  priceBounds: { min: number; max: number } | null;
}

const countBy = (ps: Product[], key: (p: Product) => (string | undefined)[]) => {
  const out: Record<string, number> = {};
  for (const p of ps) for (const k of key(p)) if (k) out[k] = (out[k] ?? 0) + 1;
  return out;
};

export function runQuery(scope: Product[], s: CatalogState): QueryResult {
  // Search first: it defines the relevance order.
  const searched = s.q ? searchCatalogue(s.q, scope).map((h) => h.product) : scope;

  const filtered = searched.filter((p) => passes(p, s));
  // "Relevance": search score when searching, otherwise curated order (popular first, then catalogue order).
  const sorted =
    s.sort !== "relevance" ? [...filtered].sort(sorters[s.sort]) : s.q ? filtered : [...filtered].sort(sorters.popularity);

  const total = sorted.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(s.page, pageCount);
  const start = (page - 1) * PAGE_SIZE;
  const items = sorted.slice(start, start + PAGE_SIZE);

  const prices = searched.map((p) => p.price).filter((n): n is number => typeof n === "number");

  return {
    items,
    total,
    page,
    pageCount,
    from: total ? start + 1 : 0,
    to: start + items.length,
    facets: {
      types: countBy(searched.filter((p) => passes(p, s, "types")), (p) => [p.productType]),
      diet: countBy(searched.filter((p) => passes(p, s, "diet")), (p) => [p.dietary]),
      tags: countBy(searched.filter((p) => passes(p, s, "tags")), (p) => p.tags),
      sizes: countBy(searched.filter((p) => passes(p, s, "sizes")), (p) => [p.packSize]),
      chips: Object.fromEntries(
        CHIPS.map((c) => [c.key, searched.filter((p) => passes(p, s, "chip") && c.test(p)).length]),
      ),
    },
    priceBounds: prices.length ? { min: Math.min(...prices), max: Math.max(...prices) } : null,
  };
}

export const activeFilterCount = (s: CatalogState) =>
  s.types.length + s.diet.length + s.tags.length + s.sizes.length + (s.min !== undefined || s.max !== undefined ? 1 : 0) + (s.chip !== "all" ? 1 : 0) + (s.q ? 1 : 0);
