"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/types/catalog";
import { productHref } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { toast } from "@/components/ui/Toast";
import { rupee } from "@/components/commerce/ProductCard";

/** Items can be ticked individually; total = sum of selected default-variant prices. No invented bundle discount. */
export function FrequentlyBoughtTogether({ product, others }: { product: Product; others: Product[] }) {
  const items = [product, ...others].filter((p) => p.price !== undefined);
  const [selected, setSelected] = useState<string[]>(items.map((p) => p.id));
  const cart = useCart();
  if (items.length < 2) return null;

  const chosen = items.filter((p) => selected.includes(p.id));
  const total = chosen.reduce((n, p) => n + (p.price ?? 0), 0);
  const mrpTotal = chosen.reduce((n, p) => n + (p.mrp ?? p.price ?? 0), 0);

  return (
    <section aria-labelledby="fbt-heading" className="grid min-w-0 items-center gap-5 rounded-[14px] bg-white p-[clamp(16px,2vw,28px)] sm:gap-6 shadow-card ring-1 ring-line/70 xl:grid-cols-[minmax(190px,0.55fr)_auto_minmax(230px,0.6fr)]">
      <div>
        <h2 id="fbt-heading" className="font-serif text-[clamp(26px,2.3vw,32px)] font-bold leading-tight text-navy">
          Frequently Bought Together
        </h2>
        <p className="mt-1.5 text-[15px] text-muted">Complete your meal with these products</p>
      </div>

      <ul className="no-scrollbar -mx-4 flex snap-x scroll-px-4 items-center gap-1.5 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 xl:flex-nowrap">
        {items.map((p, i) => {
          const on = selected.includes(p.id);
          return (
            <li key={p.id} className="flex shrink-0 snap-start items-center gap-1.5">
              {i > 0 && (
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-soft text-navy" aria-hidden>
                  <Plus className="size-4" strokeWidth={2.6} />
                </span>
              )}
              <label
                className={`relative flex w-[140px] cursor-pointer sm:w-[156px] flex-col rounded-[12px] p-2.5 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue ${
                  on ? "bg-white ring-2 ring-blue/60" : "bg-soft/60 opacity-70 ring-1 ring-line"
                }`}
              >
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => setSelected((s) => (s.includes(p.id) ? s.filter((x) => x !== p.id) : [...s, p.id]))}
                  className="absolute left-3 top-3 z-10 size-[18px] accent-[#0a3a73]"
                  aria-label={`Include ${p.name}${i === 0 ? " (this item)" : ""}`}
                />
                <span className="relative mx-auto block aspect-[1.3/1] w-full overflow-hidden rounded-lg bg-cream">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="150px" className="object-cover" />
                </span>
                <span className="mt-2 text-[13.5px] font-semibold leading-snug text-navy">
                  {i === 0 ? (
                    <>
                      {p.name} <span className="font-normal text-muted">(this item)</span>
                    </>
                  ) : (
                    <Link href={productHref(p.slug)} className="hover:text-blue" onClick={(e) => e.stopPropagation()}>
                      {p.name}
                    </Link>
                  )}
                </span>
                <span className="text-[12.5px] text-muted">{p.packSize}</span>
                <span className="mt-1 text-[16px] font-bold text-ink">{rupee(p.price!)}</span>
              </label>
            </li>
          );
        })}
      </ul>

      <div className="rounded-[12px] bg-cream p-5 ring-1 ring-[#f3e6d2]">
        <p className="text-[14px] font-semibold text-ink">
          Total for {chosen.length} item{chosen.length === 1 ? "" : "s"}
        </p>
        <p className="mt-1 flex items-baseline gap-2" aria-live="polite">
          <span className="text-[30px] font-bold text-danger">{rupee(total)}</span>
          {mrpTotal > total && <span className="text-[16px] text-muted line-through">{rupee(mrpTotal)}</span>}
        </p>
        {mrpTotal > total && <p className="text-[13.5px] font-medium text-success">You save {rupee(mrpTotal - total)} on MRP</p>}
        <button
          type="button"
          disabled={!chosen.length}
          onClick={() => {
            chosen.forEach((p) => cart.add(p.id, 1));
            toast(`${chosen.length} item${chosen.length === 1 ? "" : "s"} added to cart`);
          }}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-[9px] bg-gold text-[15.5px] font-semibold text-navy transition hover:bg-[#ffbe3d] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingCart className="size-[18px]" aria-hidden />
          Add Selected to Cart
        </button>
      </div>
    </section>
  );
}
