import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, categoryBySlug, categoryHref, subcategoryHref } from "@/data/categories";
import { products } from "@/data/products";
import { ListingPage, type SearchParams } from "@/components/shop/ListingPage";

type Params = Promise<{ category: string; subcategory: string }>;

export const dynamicParams = false;
export const generateStaticParams = () =>
  categories.flatMap((c) =>
    c.subcategories
      .filter((s) => products.some((p) => p.category === c.slug && p.subcategory === s.slug))
      .map((s) => ({ category: c.slug, subcategory: s.slug })),
  );

const resolve = async (params: Params) => {
  const { category, subcategory } = await params;
  const c = categoryBySlug(category);
  const s = c?.subcategories.find((x) => x.slug === subcategory);
  return c && s ? { c, s } : null;
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  return {
    title: `${r.s.name} — ${r.c.name}`,
    description: `Shop Narayan-Varchas ${r.s.name.toLowerCase()} from our ${r.c.name.toLowerCase()} range.`,
    alternates: { canonical: subcategoryHref(r.c.slug, r.s.slug) },
  };
}

export default async function SubcategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { c, s } = r;
  return (
    <ListingPage
      title={s.name}
      description={`${s.name} from our ${c.name} range. ${c.description}`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "All Products", href: "/shop" },
        { label: c.name, href: categoryHref(c.slug) },
        { label: s.name, href: subcategoryHref(c.slug, s.slug) },
      ]}
      scope={{ category: c.slug, subcategory: s.slug }}
      searchParams={searchParams}
    />
  );
}
