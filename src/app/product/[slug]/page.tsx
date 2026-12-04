import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { products, productBySlug, productHref } from "@/data/products";
import { categoryBySlug, categoryHref, subcategoryHref } from "@/data/categories";
import { getProductDetail } from "@/data/product-details";
import { frequentlyBoughtTogether, relatedProducts } from "@/lib/recommendations";
import { site } from "@/data/site";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { BenefitStrip } from "@/components/product/BenefitStrip";
import { ProductTabs } from "@/components/product/ProductTabs";
import { FrequentlyBoughtTogether } from "@/components/product/FrequentlyBoughtTogether";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AccordionRow } from "@/components/ui/Accordion";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  const cat = categoryBySlug(p.category)!;
  const description = `${getProductDetail(p).description} Shop ${cat.name.toLowerCase()} from Narayan-Varchas.`;
  return {
    title: `${p.name} — ${cat.name}`,
    description,
    alternates: { canonical: productHref(p.slug) },
    openGraph: { type: "website", title: `${p.name} | Narayan-Varchas`, description, url: productHref(p.slug), images: [{ url: p.gallery[0].src, alt: p.gallery[0].alt }] },
    twitter: { card: "summary_large_image", title: `${p.name} | Narayan-Varchas`, description, images: [p.gallery[0].src] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryBySlug(p.category)!;
  const sub = cat.subcategories.find((s) => s.slug === p.subcategory);
  const detail = getProductDetail(p);
  const related = relatedProducts(p, 10);
  const fbt = frequentlyBoughtTogether(p);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: cat.name, href: categoryHref(cat.slug) },
    ...(sub ? [{ label: sub.name, href: subcategoryHref(cat.slug, sub.slug) }] : []),
    { label: p.name, href: productHref(p.slug) },
  ];

  /* Structured data: only reliable fields. Offers are omitted while pricing is demo;
     no ratings/reviews are emitted until verified reviews exist. */
  const productLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    image: p.gallery.map((g) => `${site.url}${g.src}`),
    description: detail.description,
    brand: { "@type": "Brand", name: site.name },
    category: sub ? `${cat.name} > ${sub.name}` : cat.name,
    url: `${site.url}${productHref(p.slug)}`,
  };
  const live = p.variants.filter((v) => !v.isDemo && v.price !== undefined);
  if (live.length)
    productLd.offers = live.map((v) => ({
      "@type": "Offer",
      price: v.price,
      priceCurrency: "INR",
      ...(v.sku ? { sku: v.sku } : {}),
      ...(v.availability !== "unknown" ? { availability: `https://schema.org/${v.availability === "in-stock" ? "InStock" : "OutOfStock"}` } : {}),
    }));
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.href}` })),
  };

  return (
    <div className="container-shop pb-24 lg:pb-16">
      <nav aria-label="Breadcrumb" className="py-3 text-[12.5px] sm:py-4 sm:text-[14px]">
        <ol className="flex flex-wrap items-center gap-2 text-muted">
          {crumbs.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
              {i === crumbs.length - 1 ? (
                <span aria-current="page" className="font-semibold text-navy">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-blue">
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid items-start gap-[clamp(24px,4vw,60px)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.42fr)_minmax(400px,1fr)]">
        <ProductGallery product={p} />
        <div className="min-w-0">
          <PurchasePanel product={p} categoryName={cat.name} subName={sub?.name} refrigerated={detail.isRefrigerated} summary={detail.description} />
        </div>
      </div>

      <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
        <BenefitStrip items={detail.benefits} />
        <ProductTabs product={p} detail={detail} />

        <section aria-labelledby="related-heading">
          <SectionHeading id="related-heading" title="You May Also Like" action={{ label: "View All", href: categoryHref(cat.slug) }} />
          <Carousel insetArrows label="Related products" itemClassName="basis-[calc((100%-4*16px)/5)] max-xl:basis-[calc((100%-3*16px)/4)] max-md:basis-[calc((100%-12px)/2.15)]">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </Carousel>
        </section>

        <FrequentlyBoughtTogether product={p} others={fbt} />

        <section aria-labelledby="pfaq-heading" className="grid gap-6 lg:grid-cols-[minmax(240px,0.7fr)_2fr]">
          <div>
            <h2 id="pfaq-heading" className="font-serif text-[clamp(26px,2.3vw,32px)] font-bold leading-tight text-navy">
              Questions about {p.name}
            </h2>
            <p className="mt-2 text-[15px] text-muted">
              More help in our <Link href="/#faq" className="font-semibold text-blue hover:underline">general FAQs</Link>.
            </p>
          </div>
          <div className="space-y-3">
            {detail.faqs.map((f) => (
              <AccordionRow key={f.id} item={f} />
            ))}
          </div>
        </section>

        <RecentlyViewed currentId={p.id} />
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </div>
  );
}
