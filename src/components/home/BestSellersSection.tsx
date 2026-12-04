import { bestSellers } from "@/data/products";
import { ProductCard } from "@/components/commerce/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Carousel } from "@/components/ui/Carousel";
import { Leaf } from "@/components/ui/Leaf";

export function BestSellersSection() {
  return (
    <section aria-labelledby="bestsellers-heading" className="relative pt-10">
      <Leaf className="pointer-events-none absolute -right-4 bottom-0 w-20 rotate-[100deg] opacity-80" tone="#8fb37a" />
      <div className="container-nv">
        <SectionHeading
          id="bestsellers-heading"
          title="Best Sellers"
          subtitle="Our most loved products, chosen by thousands of customers"
          action={{ label: "View All", href: "/products" }}
        />
        <div data-reveal>
          <Carousel
            label="Best sellers"
            itemClassName="basis-[calc((100%-5*16px)/6)] max-xl:basis-[calc((100%-3*16px)/4)] max-md:basis-[calc((100%-16px)/2)]"
          >
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
