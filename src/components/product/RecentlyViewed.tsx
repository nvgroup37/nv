"use client";

import { useEffect } from "react";
import { productBySlug } from "@/data/products";
import { recordView, useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Records this view and shows the shopper's other recently viewed products (this device only). */
export function RecentlyViewed({ currentId }: { currentId: string }) {
  const ids = useRecentlyViewed();
  useEffect(() => recordView(currentId), [currentId]);
  const items = ids.filter((id) => id !== currentId).map(productBySlug).filter((p) => p !== undefined).slice(0, 10);
  if (!items.length) return null;
  return (
    <section aria-labelledby="recent-heading">
      <SectionHeading id="recent-heading" title="Recently Viewed" />
      <Carousel insetArrows label="Recently viewed" itemClassName="basis-[calc((100%-5*16px)/6)] max-xl:basis-[calc((100%-3*16px)/4)] max-md:basis-[calc((100%-12px)/2.15)]">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Carousel>
    </section>
  );
}
