import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, categoryBySlug, categoryHref } from "@/data/categories";
import { ListingPage, type SearchParams } from "@/components/shop/ListingPage";

type Params = Promise<{ category: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const c = categoryBySlug((await params).category);
  if (!c) return {};
  return {
    title: c.name,
    description: `${c.description} Shop Narayan-Varchas ${c.name.toLowerCase()} online.`,
    alternates: { canonical: categoryHref(c.slug) },
    openGraph: { title: `${c.name} | Narayan-Varchas`, images: [{ url: c.image }] },
  };
}

export default async function CategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const c = categoryBySlug((await params).category);
  if (!c) notFound();
  return (
    <ListingPage
      title={c.name}
      description={c.description}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "All Products", href: "/shop" },
        { label: c.name, href: categoryHref(c.slug) },
      ]}
      scope={{ category: c.slug }}
      searchParams={searchParams}
    />
  );
}
