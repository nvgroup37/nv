import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, categoryBySlug } from "@/data/categories";
import { products } from "@/data/products";
import { PageShell, PhaseNotice } from "@/components/layout/PageShell";
import { ProductGrid } from "@/components/commerce/ProductGrid";

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = categoryBySlug((await params).slug);
  return c
    ? { title: c.name, description: `Shop Narayan-Varchas ${c.name}.`, alternates: { canonical: `/category/${c.slug}` } }
    : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = categoryBySlug((await params).slug);
  if (!c) notFound();
  const list = products.filter((p) => p.category === c.slug);
  return (
    <PageShell title={c.name} intro={`${list.length} products`} crumbs={[{ label: "All Products", href: "/products" }]}>
      <PhaseNotice>Filters, sorting and full product details for this category arrive with the catalogue phase.</PhaseNotice>
      <div className="mt-8">
        <ProductGrid products={list} />
      </div>
    </PageShell>
  );
}
