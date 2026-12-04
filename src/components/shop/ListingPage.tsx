import { ShopBand, type Crumb } from "./ShopBand";
import { PromoBanners } from "./PromoBanners";
import { ShopListing, type ListingScope } from "./ShopListing";
import { parseState } from "@/lib/catalog-query";
import { site } from "@/data/site";

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** One reusable template for /shop, every category, subcategory and collection. */
export async function ListingPage({
  title,
  description,
  crumbs,
  scope,
  searchParams,
}: {
  title: string;
  description: string;
  crumbs: Crumb[];
  scope: ListingScope;
  searchParams: SearchParams;
}) {
  const initial = parseState(await searchParams);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
  };
  const key = `${scope.category ?? ""}/${scope.subcategory ?? ""}/${scope.productIds?.join(",") ?? ""}?${initial.q}`;
  return (
    <>
      <ShopBand title={title} description={description} crumbs={crumbs} />
      <div className="container-shop pb-16 pt-4">
        <PromoBanners />
        <div className="mt-4">
          <ShopListing key={key} scope={scope} initial={initial} />
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}
