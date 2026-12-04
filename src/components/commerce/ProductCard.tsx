"use client";

import Image from "next/image";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/catalog";
import { discountPercent } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { toast } from "@/components/ui/Toast";

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Badge({ product }: { product: Product }) {
  const off = discountPercent(product.commercials);
  const label = product.badge === "Discount" ? (off ? `${off}% OFF` : null) : product.badge;
  if (!label) return null;
  const tone =
    product.badge === "Discount"
      ? "bg-danger text-white"
      : product.badge === "Bestseller"
        ? "bg-gold text-navy"
        : "bg-success text-white";
  return (
    <span className={`absolute left-2.5 top-2.5 z-10 rounded-full px-2.5 py-[3px] text-[10.5px] font-bold tracking-wide ${tone}`}>
      {label}
    </span>
  );
}

export function WishlistButton({ product, className = "" }: { product: Product; className?: string }) {
  const wishlist = useWishlist();
  const saved = wishlist.has(product.id);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      onClick={() => {
        const added = wishlist.toggle(product.id);
        toast(added ? `${product.name} saved to wishlist` : `Removed from wishlist`, "wishlist");
      }}
      className={`grid size-8 place-items-center rounded-full bg-white/90 text-gold transition hover:scale-110 ${className}`}
    >
      <Heart className="size-[18px]" strokeWidth={2.2} fill={saved ? "#f7b32b" : "none"} aria-hidden />
    </button>
  );
}

export function AddToCartButton({ product }: { product: Product }) {
  const cart = useCart();
  const qty = cart.qtyOf(product.id);
  const base = "flex h-[40px] w-full items-center justify-center rounded-[7px] text-[15px] font-semibold text-white transition";

  if (!product.commercials) {
    return (
      <button type="button" disabled className={`${base} cursor-not-allowed bg-muted/40`}>
        Coming soon
      </button>
    );
  }

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          cart.add(product.id);
          toast(`${product.name} added to cart`);
        }}
        className={`${base} gap-2 bg-navy hover:bg-blue active:scale-[0.98]`}
        aria-label={`Add ${product.name} to cart`}
      >
        <ShoppingCart className="size-[17px]" strokeWidth={2.2} aria-hidden />
        Add
      </button>
    );
  }

  return (
    <div className={`${base} justify-between bg-navy px-1`} role="group" aria-label={`${product.name} quantity`}>
      <button
        type="button"
        onClick={() => cart.setQty(product.id, qty - 1)}
        aria-label={`Decrease ${product.name} quantity`}
        className="grid size-8 place-items-center rounded-md hover:bg-white/15"
      >
        <Minus className="size-4" strokeWidth={2.6} aria-hidden />
      </button>
      <span aria-live="polite" className="tabular-nums">{qty} in cart</span>
      <button
        type="button"
        onClick={() => {
          cart.add(product.id);
          toast(`${product.name} × ${qty + 1} in cart`);
        }}
        aria-label={`Increase ${product.name} quantity`}
        className="grid size-8 place-items-center rounded-md hover:bg-white/15"
      >
        <Plus className="size-4" strokeWidth={2.6} aria-hidden />
      </button>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const c = product.commercials;
  const discounted = Boolean(c?.mrp && c.mrp > c.price);
  return (
    <article className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-2.5 shadow-card ring-1 ring-line/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[1.18/1] overflow-hidden rounded-[7px] bg-white">
        <Badge product={product} />
        <WishlistButton product={product} className="absolute right-1.5 top-1.5 z-10" />
        {product.image ? (
          <Image
            src={product.image}
            alt={product.imageAlt ?? product.name}
            fill
            sizes="(min-width:1280px) 200px, (min-width:768px) 30vw, 45vw"
            className="object-cover transition duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="grid h-full place-items-center bg-cream text-xs text-muted">Photo coming soon</div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
        <h3 className="text-[15px] font-semibold leading-snug text-navy">{product.name}</h3>
        {c && <p className="mt-1 text-[13.5px] text-muted">{c.packSize}</p>}
        {c && (
          <p className="mb-3 mt-1.5 flex items-baseline gap-2">
            <span className={`text-[20px] font-bold ${discounted ? "text-danger" : "text-navy"}`}>{rupee(c.price)}</span>
            {discounted && (
              <span className="text-[13px] text-muted line-through">
                <span className="sr-only">MRP </span>
                {rupee(c.mrp!)}
              </span>
            )}
          </p>
        )}
        <div className="mt-auto">
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
