import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { products, productCount } from "@/data/products";
import { categories } from "@/data/categories";
import { searchCatalogue } from "@/lib/search";
import { emptyState, parseState, runQuery, serializeState, PAGE_SIZE } from "@/lib/catalog-query";
import { collections, collectionProducts } from "@/data/collections";

const names = (q: string) => searchCatalogue(q).map((h) => h.product.name);

describe("catalogue", () => {
  it("has exactly 75 products in 7 categories with the supplied counts", () => {
    expect(products).toHaveLength(75);
    expect(categories).toHaveLength(7);
    const expected: Record<string, number> = {
      "gravy-bases-sauces": 15, marinades: 7, "veg-pickles": 7, "non-veg-pickles": 10,
      "karam-podi": 6, "instant-foods-premixes": 16, "idli-dosa-batters": 14,
    };
    for (const [slug, n] of Object.entries(expected)) expect(productCount(slug as never)).toBe(n);
  });
  it("has unique ids/slugs and no duplicate names", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(75);
    expect(new Set(products.map((p) => p.name.toLowerCase())).size).toBe(75);
  });
  it("maps every product to a real category + subcategory", () => {
    for (const p of products) {
      const c = categories.find((x) => x.slug === p.category);
      expect(c, p.name).toBeTruthy();
      expect(c!.subcategories.some((s) => s.slug === p.subcategory), `${p.name} → ${p.subcategory}`).toBe(true);
    }
  });
  it("every product image exists on disk", () => {
    for (const p of products) expect(existsSync(join(process.cwd(), "public", p.image)), p.image).toBe(true);
  });
  it("never fabricates stock and flags demo pricing", () => {
    for (const p of products) {
      expect(p.availability).toBe("unknown");
      expect(p.pricingIsDemo).toBe(true);
      if (p.mrp) expect(p.mrp).toBeGreaterThan(p.price!);
    }
  });
  it("non-veg pickles are the only non-vegetarian items; gravies/marinades are unset", () => {
    for (const p of products) {
      if (p.category === "non-veg-pickles") expect(p.dietary).toBe("non-vegetarian");
      else if (p.category === "marinades" || p.category === "gravy-bases-sauces") expect(p.dietary).toBeUndefined();
      else expect(p.dietary).toBe("vegetarian");
    }
  });
  it("collections resolve to real products", () => {
    for (const c of collections) for (const p of collectionProducts(c)) expect(products).toContain(p);
  });
});

describe("search", () => {
  it("mango → both mango pickles", () => {
    expect(names("mango").sort()).toEqual(["Avakaya Mango Pickle", "Mango Allam Pickle"]);
  });
  it("biryani → both biryani marinades", () => {
    expect(names("Biryani").sort()).toEqual(["Hyderabad Biryani Marinade", "Zafrani Biryani Marinade"]);
  });
  it("millet → every millet-tagged product across categories", () => {
    const millet = products.filter((p) => p.tags.includes("millet")).map((p) => p.name).sort();
    expect(names("millet").sort()).toEqual(millet);
    expect(new Set(searchCatalogue("millet").map((h) => h.product.category)).size).toBeGreaterThan(1);
  });
  it("exact, partial, category, keyword and plural queries", () => {
    expect(names("Gongura Pickle")[0]).toBe("Gongura Pickle");
    expect(names("gong")).toContain("Gongura Pickle");
    expect(names("karam podi")).toHaveLength(6);
    expect(names("fish")).toHaveLength(5);
    const pickles = names("pickles");
    for (const p of products.filter((x) => x.productType === "pickle")) expect(pickles).toContain(p.name);
    expect(names("sesame")).toEqual(["Nuvvula Karam Podi"]);
    expect(names("country chicken")).toEqual(["Natu Kodi Pickle"]);
  });
  it("is case-insensitive and returns nothing for nonsense", () => {
    expect(names("AVAKAYA")).toEqual(names("avakaya"));
    expect(names("zzzqqq")).toEqual([]);
  });
});

describe("filters, sort, pagination, URL state", () => {
  const base = emptyState();
  it("paginates 24 per page", () => {
    const r = runQuery(products, base);
    expect(r.items).toHaveLength(PAGE_SIZE);
    expect([r.from, r.to, r.total, r.pageCount]).toEqual([1, 24, 75, 4]);
    const last = runQuery(products, { ...base, page: 4 });
    expect([last.from, last.to]).toEqual([73, 75]);
  });
  it("combines type + diet + price filters", () => {
    const r = runQuery(products, { ...base, types: ["pickle"], diet: ["vegetarian"], max: 300 });
    expect(r.total).toBe(7);
    expect(r.items.every((p) => p.productType === "pickle" && p.dietary === "vegetarian" && p.price! <= 300)).toBe(true);
  });
  it("chips and tags filter", () => {
    expect(runQuery(products, { ...base, chip: "non-veg" }).total).toBe(10);
    expect(runQuery(products, { ...base, chip: "batter" }).total).toBe(14);
    expect(runQuery(products, { ...base, tags: ["millet"] }).items.every((p) => p.tags.includes("millet"))).toBe(true);
  });
  it("facet counts exclude their own group", () => {
    const r = runQuery(products, { ...base, types: ["batter"] });
    expect(r.facets.types["pickle"]).toBe(17);
    expect(r.facets.types["batter"]).toBe(14);
  });
  it("sorts by price and name", () => {
    const asc = runQuery(products, { ...base, sort: "price-asc", page: 1 }).items.map((p) => p.price!);
    expect([...asc].sort((a, b) => a - b)).toEqual(asc);
    const desc = runQuery(products, { ...base, sort: "price-desc" }).items.map((p) => p.price!);
    expect([...desc].sort((a, b) => b - a)).toEqual(desc);
    const az = runQuery(products, { ...base, sort: "name-asc" }).items.map((p) => p.name);
    expect([...az].sort((a, b) => a.localeCompare(b))).toEqual(az);
    const za = runQuery(products, { ...base, sort: "name-desc" }).items.map((p) => p.name);
    expect([...za].sort((a, b) => b.localeCompare(a))).toEqual(za);
  });
  it("relevance follows search score", () => {
    expect(runQuery(products, { ...base, q: "avakaya" }).items[0].name).toBe("Avakaya Mango Pickle");
  });
  it("round-trips through the URL and rejects junk", () => {
    const s = { ...base, q: "pickle", types: ["pickle" as const], diet: ["vegetarian" as const], min: 200, sort: "price-asc" as const, page: 2, chip: "spicy" as const };
    expect(parseState(new URLSearchParams(serializeState(s).slice(1)))).toEqual(s);
    const junk = parseState(new URLSearchParams("type=hack,pickle&sort=evil&page=-3&chip=x&diet=meat"));
    expect(junk.types).toEqual(["pickle"]);
    expect([junk.sort, junk.page, junk.chip, junk.diet.length]).toEqual(["relevance", 1, "all", 0]);
  });
});
