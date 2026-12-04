import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { products, productBySlug } from "@/data/products";
import { getProductDetail, VERIFIED_DETAILS } from "@/data/product-details";
import { frequentlyBoughtTogether, relatedProducts } from "@/lib/recommendations";
import { checkServiceability, SERVICEABILITY_CONFIGURED } from "@/lib/serviceability";

describe("product detail data", () => {
  it("every product resolves by slug and has ≥1 gallery image and variant", () => {
    for (const p of products) {
      expect(productBySlug(p.slug)).toBe(p);
      expect(p.gallery.length).toBeGreaterThan(0);
      expect(p.variants.length).toBeGreaterThan(0);
      expect(p.variants[0].packSize).toBe(p.packSize);
      expect(p.variants[0].price).toBe(p.price);
    }
  });
  it("gallery images exist and are unique per product", () => {
    for (const p of products) {
      for (const g of p.gallery) expect(existsSync(join(process.cwd(), "public", g.src)), g.src).toBe(true);
      expect(new Set(p.gallery.map((g) => g.src)).size).toBe(p.gallery.length);
    }
  });
  it("variant ids are unique and stable", () => {
    const ids = products.flatMap((p) => p.variants.map((v) => v.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(productBySlug("avakaya-mango-pickle")!.variants.map((v) => v.packSize)).toEqual(["250 g", "500 g", "1 kg"]);
  });
  it("never invents verified facts", () => {
    expect(Object.keys(VERIFIED_DETAILS)).toHaveLength(0);
    for (const p of products) {
      const d = getProductDetail(p);
      expect(d.ingredients).toBeUndefined();
      expect(d.nutrition).toBeUndefined();
      expect(d.ratings).toBeUndefined();
      expect(d.shelfLife).toBeUndefined();
      expect(d.faqs.length).toBeGreaterThanOrEqual(4);
    }
  });
  it("flags name-evident allergens and refrigerated batters", () => {
    expect(getProductDetail(productBySlug("palli-karam-podi")!).allergens.nameEvident).toEqual(["Peanut"]);
    expect(getProductDetail(productBySlug("prawn-pickle")!).allergens.nameEvident).toEqual(["Crustacean shellfish"]);
    expect(getProductDetail(productBySlug("tuna-fish-pickle")!).allergens.nameEvident).toEqual(["Fish"]);
    for (const p of products) expect(getProductDetail(p).isRefrigerated).toBe(p.productType === "batter");
  });
});

describe("recommendations", () => {
  it("Avakaya FBT follows the curated demo list", () => {
    expect(frequentlyBoughtTogether(productBySlug("avakaya-mango-pickle")!).map((p) => p.slug)).toEqual([
      "nalla-karam-podi", "gongura-pickle", "plain-rice-dosa-batter",
    ]);
  });
  it("every product gets FBT and related items, never itself", () => {
    for (const p of products) {
      const f = frequentlyBoughtTogether(p);
      const r = relatedProducts(p, 10);
      expect(f.length).toBeGreaterThan(0);
      expect(r).toHaveLength(10);
      expect(f.map((x) => x.id)).not.toContain(p.id);
      expect(r.map((x) => x.id)).not.toContain(p.id);
      expect(new Set(r.map((x) => x.id)).size).toBe(10);
    }
  });
  it("related starts with the same subcategory", () => {
    const r = relatedProducts(productBySlug("tuna-fish-pickle")!, 4);
    expect(r.every((x) => x.subcategory === "fish")).toBe(true);
  });
});

describe("serviceability", () => {
  it("distinguishes invalid from not-configured and never claims serviceable", async () => {
    expect(SERVICEABILITY_CONFIGURED).toBe(false);
    expect((await checkServiceability("12")).status).toBe("invalid");
    expect((await checkServiceability("012345")).status).toBe("invalid");
    expect((await checkServiceability("500081")).status).toBe("not-configured");
  });
});
