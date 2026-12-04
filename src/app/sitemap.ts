import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { categories } from "@/data/categories";
import { infoPages } from "@/data/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/products", "/offers", ...categories.map((c) => `/category/${c.slug}`), ...Object.keys(infoPages).map((s) => `/pages/${s}`)];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
