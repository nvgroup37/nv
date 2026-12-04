import type { Metadata } from "next";
import Link from "next/link";
import { categories, categoryHref } from "@/data/categories";
import { products } from "@/data/products";
import { PageShell, PhaseNotice } from "@/components/layout/PageShell";
import { ProductGrid } from "@/components/commerce/ProductGrid";

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse all 75 Narayan-Varchas products across pickles, gravy bases, marinades, karam podi, premixes and batters.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <PageShell title="All Products" intro={`${products.length} authentic products across ${categories.length} categories.`}>
      <PhaseNotice>
        The full catalogue with filters, product pages and verified pricing is coming in the next phase. Products marked
        “Coming soon” can&apos;t be ordered yet.
      </PhaseNotice>
      {categories.map((c) => {
        const list = products.filter((p) => p.category === c.slug);
        return (
          <section key={c.slug} className="mt-10" aria-labelledby={`h-${c.slug}`}>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 id={`h-${c.slug}`} className="font-serif text-2xl font-bold text-navy">
                {c.name} <span className="font-sans text-sm font-normal text-muted">({list.length})</span>
              </h2>
              <Link href={categoryHref(c.slug)} className="text-sm font-semibold text-blue hover:underline">
                View category
              </Link>
            </div>
            <ProductGrid products={list} />
          </section>
        );
      })}
    </PageShell>
  );
}
