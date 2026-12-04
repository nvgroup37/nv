import type { Metadata } from "next";
import { ListingPage, type SearchParams } from "@/components/shop/ListingPage";

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const q = (await searchParams).q;
  return {
    title: q ? `Search: ${String(q).slice(0, 60)}` : "All Products",
    description: "Explore the complete Narayan-Varchas range — pickles, gravy bases, marinades, karam podi, instant premixes and fresh batters.",
    alternates: { canonical: "/shop" },
    ...(q ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").trim().slice(0, 80);
  return (
    <ListingPage
      title={q ? `Results for “${q}”` : "All Products"}
      description={
        q
          ? "Matching products across every category. Refine with the filters below."
          : "Explore our complete range of authentic Indian food products made with tradition and quality."
      }
      crumbs={[
        { label: "Home", href: "/" },
        { label: "All Products", href: "/shop" },
      ]}
      scope={{}}
      searchParams={searchParams}
    />
  );
}
