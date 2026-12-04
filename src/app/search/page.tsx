import type { Metadata } from "next";
import { searchProducts } from "@/data/products";
import { PageShell } from "@/components/layout/PageShell";
import { ProductGrid } from "@/components/commerce/ProductGrid";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").slice(0, 80);
  const results = searchProducts(q);
  return (
    <PageShell
      title={q ? `Results for “${q}”` : "Search"}
      intro={q ? `${results.length} product${results.length === 1 ? "" : "s"} found` : "Type in the search bar above to find products."}
    >
      {results.length > 0 ? (
        <ProductGrid products={results} />
      ) : q ? (
        <p className="text-muted">No products match your search. Try “pickle”, “batter” or “gravy”.</p>
      ) : null}
    </PageShell>
  );
}
