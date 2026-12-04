import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { infoPages } from "@/data/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/shop",
    ...categories.map((c) => `/shop/${c.slug}`),
    ...categories.flatMap((c) =>
      c.subcategories.filter((s) => products.some((p) => p.subcategory === s.slug && p.category === c.slug)).map((s) => `/shop/${c.slug}/${s.slug}`),
    ),
    ...products.map((p) => `/product/${p.slug}`),
    ...collections.filter((c) => c.select(products).length).map((c) => `/collections/${c.slug}`),
    ...Object.keys(infoPages).map((s) => `/pages/${s}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
