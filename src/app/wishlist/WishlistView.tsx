"use client";

import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import { productBySlug } from "@/data/products";
import { ProductGrid } from "@/components/commerce/ProductGrid";

export function WishlistView() {
  const { ids } = useWishlist();
  const items = ids.map(productBySlug).filter((p) => p !== undefined);
  if (!items.length)
    return (
      <p className="text-muted">
        Your wishlist is empty. Tap the heart on any product to save it.{" "}
        <Link href="/" className="font-semibold text-blue underline">Continue shopping</Link>
      </p>
    );
  return <ProductGrid products={items} />;
}
