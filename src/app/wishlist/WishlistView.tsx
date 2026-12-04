"use client";

import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import { productBySlug } from "@/data/products";
import { ProductCard } from "@/components/commerce/ProductCard";

export function WishlistView() {
  const { ids } = useWishlist();
  const items = ids.map(productBySlug).filter((p) => p !== undefined);
  if (!items.length)
    return (
      <p className="text-muted">
        Your wishlist is empty. Tap the heart on any product to save it.{" "}
        <Link href="/shop" className="font-semibold text-blue underline">Browse products</Link>
      </p>
    );
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
