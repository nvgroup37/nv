"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product, ProductBadge } from "@/types/catalog";
import { discountPercent, productHref } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { toast } from "@/components/ui/Toast";

export const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const badgeTone: Record<ProductBadge, string> = {
  Bestseller: "bg-gold text-navy",
  Popular: "bg-success text-white",
  New: "bg-success text-white",
  Fresh: "bg-blue text-white",
  "Limited Offer": "bg-danger text-white",
};

export function ProductBadgePill({ badge }: { badge?: ProductBadge }) {
  if (!badge) return null;
  return (
    <span className={`absolute left-0 top-2.5 z-10 rounded-r-full py-[3px] pl-2.5 pr-3 text-[11px] font-bold tracking-wide ${badgeTone[badge]}`}>
      {badge}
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
      className={`grid size-[30px] place-items-center rounded-full bg-white text-gold shadow-sm transition hover:scale-110 ${className}`}
    >
      <Heart className="size-[17px]" strokeWidth={2.2} fill={saved ? "#f7b32b" : "none"} aria-hidden />
    </button>
  );
}

export function AddToCartButton({ product }: { product: Product }) {
  const cart = useCart();
  const qty = cart.qtyOf(product.id);
  const base = "flex h-[38px] w-full items-center justify-center rounded-[6px] text-[14px] font-semibold text-white transition";

  if (product.price === undefined) {
    return (
      <button type="button" disabled className={`${base} cursor-not-allowed bg-muted/40`}>
        Price coming soon
      </button>
    );
  }
  if (product.availability === "out-of-stock") {
    return (
      <button type="button" disabled className={`${base} cursor-not-allowed bg-muted/50`}>
        Out of stock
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
        <ShoppingCart className="size-[16px]" strokeWidth={2.2} aria-hidden />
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
      <span aria-live="polite" className="tabular-nums">
        {qty} in cart
      </span>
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

function PriceRow({ product }: { product: Product }) {
  if (product.price === undefined) return <p className="text-[13px] text-muted">Price on request</p>;
  const off = discountPercent(product);
  return (
    <p className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
      <span className={`text-[18px] font-bold leading-none ${off ? "text-danger" : "text-navy"}`}>{rupee(product.price)}</span>
      {off > 0 && (
        <>
          <span className="text-[12.5px] text-muted line-through">
            <span className="sr-only">MRP </span>
            {rupee(product.mrp!)}
          </span>
          <span className="rounded bg-danger/10 px-1 py-0.5 text-[10.5px] font-bold text-danger">{off}% OFF</span>
        </>
      )}
    </p>
  );
}

function AvailabilityLine({ product }: { product: Product }) {
  if (product.availability === "unknown") return null;
  const inStock = product.availability === "in-stock";
  return (
    <p className={`mt-1.5 flex items-center gap-1.5 text-[12.5px] ${inStock ? "text-success" : "text-danger"}`}>
      <span className={`size-2 rounded-full ${inStock ? "bg-success" : "bg-danger"}`} aria-hidden />
      {inStock ? "In Stock" : "Out of Stock"}
    </p>
  );
}

export function ProductCard({
  product,
  layout = "grid",
  priority = false,
}: {
  product: Product;
  layout?: "grid" | "list";
  priority?: boolean;
}) {
  if (layout === "list") {
    return (
      <article className="group flex flex-wrap items-center gap-3 rounded-[var(--radius-card)] bg-white p-3 shadow-card ring-1 ring-line/70 transition hover:shadow-lift sm:flex-nowrap sm:gap-5">
        <div className="relative aspect-[1.5/1] w-[120px] shrink-0 overflow-hidden rounded-[7px] sm:w-[190px]">
          <ProductBadgePill badge={product.badge} />
          <Link href={productHref(product.slug)} tabIndex={-1} aria-hidden className="absolute inset-0">
            <Image src={product.image} alt={product.imageAlt} fill sizes="190px" className="object-cover" priority={priority} />
          </Link>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold text-navy sm:text-[16px]">
            <Link href={productHref(product.slug)} className="hover:text-blue">
              {product.name}
            </Link>
          </h3>
          {product.packSize && <p className="mt-1 text-[13px] text-muted">{product.packSize}</p>}
          <div className="mt-2.5">
            <PriceRow product={product} />
          </div>
          <AvailabilityLine product={product} />
        </div>
        <div className="flex w-full shrink-0 flex-row-reverse items-center gap-3 sm:w-[180px] sm:flex-col sm:items-end">
          <WishlistButton product={product} className="ring-1 ring-line" />
          <AddToCartButton product={product} />
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-card ring-1 ring-line/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[1.5/1] overflow-hidden bg-cream">
        <ProductBadgePill badge={product.badge} />
        <WishlistButton product={product} className="absolute right-2 top-2 z-10" />
        <Link href={productHref(product.slug)} tabIndex={-1} aria-hidden className="absolute inset-0">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(min-width:1440px) 200px, (min-width:1024px) 20vw, 45vw"
          className="object-cover transition duration-500 group-hover:scale-[1.06]"
        />
        </Link>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5">
        <h3 className="text-[14.5px] font-semibold leading-snug text-navy">
          <Link href={productHref(product.slug)} className="hover:text-blue">
            {product.name}
          </Link>
        </h3>
        {product.packSize && <p className="mt-0.5 text-[12.5px] text-muted">{product.packSize}</p>}
        <div className="mt-2">
          <PriceRow product={product} />
        </div>
        <AvailabilityLine product={product} />
        <div className="mt-auto pt-3">
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
