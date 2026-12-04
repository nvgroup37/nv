"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, Minus, Plus, Share2, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/types/catalog";
import { discountPercent } from "@/data/products";
import { useCart, MAX_QTY_PER_LINE } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { toast } from "@/components/ui/Toast";
import { rupee } from "@/components/commerce/ProductCard";
import { DeliveryChecker } from "./DeliveryChecker";

/** Phase 4 replaces this with the checkout route. */
export const CHECKOUT_ENTRY_ROUTE = "/cart";

export function QuantitySelector({ value, onChange, max = MAX_QTY_PER_LINE, label }: { value: number; onChange: (n: number) => void; max?: number; label: string }) {
  const btn = "grid h-full w-11 place-items-center text-navy transition hover:bg-soft disabled:cursor-not-allowed disabled:opacity-35";
  return (
    <div className="flex h-11 w-[150px] items-stretch overflow-hidden rounded-lg bg-white ring-1 ring-line" role="group" aria-label={label}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <Minus className="size-4" strokeWidth={2.4} aria-hidden />
      </button>
      <output aria-live="polite" className="grid flex-1 place-items-center border-x border-line text-[16px] font-semibold tabular-nums text-ink">
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-4" strokeWidth={2.4} aria-hidden />
      </button>
    </div>
  );
}

export function PurchasePanel({
  product,
  categoryName,
  subName,
  refrigerated,
  summary,
}: {
  product: Product;
  categoryName: string;
  subName?: string;
  refrigerated: boolean;
  summary?: string;
}) {
  const router = useRouter();
  const cart = useCart();
  const wishlist = useWishlist();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const buyRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);

  // Phones/tablets: sticky purchase bar once the main buttons scroll out of view.
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = buyRef.current;
      if (el) setShowBar(el.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const inCart = cart.qtyOf(product.id, variant.id);
  const maxQty = Math.max(1, MAX_QTY_PER_LINE - inCart);
  const off = discountPercent(variant);
  const saved = wishlist.has(product.id);
  const canBuy = variant.price !== undefined && variant.availability !== "out-of-stock";

  const add = () => {
    if (!canBuy) return false;
    const q = Math.min(Math.max(1, qty), maxQty);
    cart.add(product.id, q, variant.id);
    return q;
  };

  const share = async () => {
    const url = `${window.location.origin}/product/${product.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${product.name} | Narayan-Varchas`, url });
        return;
      }
    } catch {
      /* user cancelled native share — fall through to copy */
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Product link copied", "info");
    } catch {
      toast("Couldn't copy the link — please copy it from the address bar", "info");
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {product.dietary && (
          <span className={`rounded-md px-2.5 py-1 text-[12px] font-semibold text-white ${product.dietary === "vegetarian" ? "bg-success" : "bg-danger"}`}>
            {product.dietary === "vegetarian" ? "Veg" : "Non-Veg"}
          </span>
        )}
        <span className="rounded-md bg-gold-soft px-2.5 py-1 text-[12px] font-medium text-navy">
          {categoryName}
          {subName ? ` · ${subName}` : ""}
        </span>
        {refrigerated && <span className="rounded-md bg-[#e3edf8] px-2.5 py-1 text-[12px] font-medium text-blue">Keep Refrigerated</span>}
      </div>

      <h1 className="mt-3 font-serif text-[clamp(30px,2.7vw,40px)] font-bold leading-[1.15] text-navy">{product.name}</h1>
      {summary && <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{summary}</p>}

      <a href="#reviews" className="mt-2.5 inline-flex items-center gap-2 text-[14px] text-muted hover:text-blue">
        <span className="flex" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="size-4 text-line" fill="currentColor" />
          ))}
        </span>
        No reviews yet · Be the first to review
      </a>

      <div className="mt-5 flex flex-wrap items-baseline gap-3">
        {variant.price !== undefined ? (
          <>
            <span className={`text-[34px] font-bold leading-none sm:text-[40px] ${off ? "text-danger" : "text-navy"}`}>{rupee(variant.price)}</span>
            {off > 0 && (
              <>
                <span className="text-[20px] text-muted line-through">
                  <span className="sr-only">MRP </span>
                  {rupee(variant.mrp!)}
                </span>
                <span className="rounded-md bg-danger/10 px-2 py-1 text-[15px] font-bold text-danger">{off}% OFF</span>
              </>
            )}
          </>
        ) : (
          <span className="text-[18px] font-semibold text-muted">Price coming soon</span>
        )}
      </div>
      {off > 0 && variant.mrp && variant.price && (
        <p className="mt-1.5 text-[13.5px] font-medium text-success">You save {rupee(variant.mrp - variant.price)}</p>
      )}
      {variant.isDemo && <p className="mt-1 text-[12.5px] text-muted">Indicative price — final pricing confirmed before launch.</p>}

      {product.variants.length > 1 && (
        <fieldset className="mt-6">
          <legend className="text-[16px] font-semibold text-ink">Pack Size</legend>
          <div className="mt-2.5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3" role="radiogroup" aria-label="Pack size">
            {product.variants.map((v) => {
              const selected = v.id === variant.id;
              const vOff = discountPercent(v);
              return (
                <label
                  key={v.id}
                  className={`relative grid min-w-0 cursor-pointer place-items-center rounded-[10px] px-2 py-2.5 sm:min-w-[128px] sm:px-4 text-center transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue ${
                    selected ? "bg-[#eef4fb] ring-2 ring-blue" : "bg-white ring-1 ring-line hover:ring-blue/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="pack"
                    value={v.id}
                    checked={selected}
                    onChange={() => {
                      setVariantId(v.id);
                      setQty(1);
                    }}
                    className="sr-only"
                  />
                  <span className="text-[16px] font-semibold text-navy">{v.packSize}</span>
                  {v.price !== undefined && <span className="text-[14px] text-ink/80">{rupee(v.price)}</span>}
                  {vOff > 0 && <span className="text-[12px] font-medium text-success">Save {vOff}%</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
      {product.variants.length === 1 && (
        <p className="mt-5 text-[15px] text-ink">
          Pack size: <strong className="text-navy">{variant.packSize}</strong>
        </p>
      )}

      <div className="mt-6">
        <p id="qty-label" className="text-[16px] font-semibold text-ink">
          Quantity
        </p>
        <div className="mt-2.5 flex items-center gap-3">
          <QuantitySelector value={qty} onChange={(n) => setQty(Math.min(maxQty, Math.max(1, n)))} max={maxQty} label="Quantity" />
          {inCart > 0 && (
            <Link href="/cart" className="text-[13.5px] font-medium text-blue hover:underline">
              {inCart} already in cart
            </Link>
          )}
        </div>
      </div>

      <div ref={buyRef} className="mt-6 grid grid-cols-[1.4fr_1fr] gap-2.5 sm:gap-3">
        <button
          type="button"
          disabled={!canBuy}
          onClick={() => {
            const q = add();
            if (q) toast(`${product.name} (${variant.packSize}) × ${q} added to cart`);
          }}
          className="flex h-[52px] items-center justify-center gap-2.5 rounded-[9px] bg-navy text-[16px] sm:h-[56px] sm:text-[17px] font-semibold text-white transition hover:bg-blue active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-muted/40"
        >
          <ShoppingCart className="size-5" strokeWidth={2.2} aria-hidden />
          Add to Cart
        </button>
        <button
          type="button"
          disabled={!canBuy}
          onClick={() => {
            if (add()) router.push(CHECKOUT_ENTRY_ROUTE);
          }}
          className="h-[52px] rounded-[9px] bg-gold text-[16px] sm:h-[56px] sm:text-[17px] font-semibold text-navy shadow-[0_6px_16px_rgb(247_179_43/0.3)] transition hover:bg-[#ffbe3d] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy Now
        </button>
      </div>

      <div className="mt-5">
        <DeliveryChecker refrigerated={refrigerated} />
      </div>

      <div className="mt-4 flex items-center gap-5 text-[14px]">
        <button
          type="button"
          aria-pressed={saved}
          onClick={() => {
            const added = wishlist.toggle(product.id);
            toast(added ? `${product.name} saved to wishlist` : "Removed from wishlist", "wishlist");
          }}
          className="flex items-center gap-2 font-medium text-navy hover:text-blue"
        >
          <Heart className="size-[18px] text-gold" fill={saved ? "#f7b32b" : "none"} strokeWidth={2.2} aria-hidden />
          {saved ? "Saved to Wishlist" : "Add to Wishlist"}
        </button>
        <span className="h-4 w-px bg-line" aria-hidden />
        <button type="button" onClick={share} className="flex items-center gap-2 font-medium text-navy hover:text-blue">
          <Share2 className="size-[18px]" aria-hidden />
          Share
        </button>
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2.5 shadow-[0_-6px_20px_rgb(16_38_77/0.08)] backdrop-blur transition-transform duration-300 lg:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!showBar}
        inert={!showBar}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-muted">
              {product.name} · {variant.packSize}
            </p>
            {variant.price !== undefined && <p className={`text-[19px] font-bold leading-tight ${off ? "text-danger" : "text-navy"}`}>{rupee(variant.price)}</p>}
          </div>
          <button
            type="button"
            disabled={!canBuy}
            onClick={() => {
              const q = add();
              if (q) toast(`${product.name} (${variant.packSize}) × ${q} added to cart`);
            }}
            className="flex h-11 items-center gap-2 rounded-[9px] bg-navy px-4 text-[14.5px] font-semibold text-white disabled:bg-muted/40"
          >
            <ShoppingCart className="size-[18px]" aria-hidden />
            Add
          </button>
          <button
            type="button"
            disabled={!canBuy}
            onClick={() => {
              if (add()) router.push(CHECKOUT_ENTRY_ROUTE);
            }}
            className="h-11 rounded-[9px] bg-gold px-4 text-[14.5px] font-semibold text-navy disabled:opacity-50"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
