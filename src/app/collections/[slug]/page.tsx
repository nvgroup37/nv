import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collectionBySlug, collectionProducts, collections } from "@/data/collections";
import { ListingPage, type SearchParams } from "@/components/shop/ListingPage";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => collections.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const c = collectionBySlug((await params).slug);
  return c ? { title: c.title, description: c.description, alternates: { canonical: `/collections/${c.slug}` } } : {};
}

export default async function CollectionPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const c = collectionBySlug((await params).slug);
  if (!c) notFound();
  return (
    <ListingPage
      title={c.title}
      description={c.description}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "All Products", href: "/shop" },
        { label: c.title, href: `/collections/${c.slug}` },
      ]}
      scope={{ productIds: collectionProducts(c).map((p) => p.id), emptyMessage: c.emptyMessage }}
      searchParams={searchParams}
    />
  );
}
