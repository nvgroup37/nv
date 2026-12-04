"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function CartView() {
  const cart = useCart();
  if (!cart.items.length)
    return (
      <p className="text-muted">
        Your cart is empty.{" "}
        <Link href="/" className="font-semibold text-blue underline">Start shopping</Link>
      </p>
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <ul className="divide-y divide-line rounded-xl bg-white ring-1 ring-line">
        {cart.items.map(({ product: p, variant: v, qty }) => (
          <li key={v.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:flex-nowrap">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-cream">
              {p.image && <Image src={p.image} alt={p.imageAlt ?? p.name} fill sizes="80px" className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1 basis-[calc(100%-96px)] sm:basis-auto">
              <Link href={`/product/${p.slug}`} className="font-semibold text-navy hover:text-blue">{p.name}</Link>
              <p className="text-sm text-muted">{v.packSize}</p>
              <p className="mt-1 font-bold text-ink">{rupee((v.price ?? 0) * qty)}</p>
            </div>
            <div className="ml-24 flex items-center gap-1 rounded-lg ring-1 ring-line sm:ml-0" role="group" aria-label={`${p.name} ${v.packSize} quantity`}>
              <button type="button" aria-label="Decrease quantity" onClick={() => cart.setQty(p.id, qty - 1, v.id)} className="grid size-9 place-items-center text-navy hover:bg-soft">
                <Minus className="size-4" />
              </button>
              <span className="w-6 text-center tabular-nums">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => cart.add(p.id, 1, v.id)} className="grid size-9 place-items-center text-navy hover:bg-soft">
                <Plus className="size-4" />
              </button>
            </div>
            <button type="button" aria-label={`Remove ${p.name} ${v.packSize}`} onClick={() => cart.remove(p.id, v.id)} className="ml-auto grid size-9 sm:ml-0 place-items-center rounded-lg text-muted hover:bg-soft hover:text-danger">
              <Trash2 className="size-4" />
            </button>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-xl bg-cream p-6 ring-1 ring-[#f6ead6]">
        <h2 className="font-serif text-xl font-bold text-navy">Order summary</h2>
        <dl className="mt-4 flex justify-between text-[15px]">
          <dt className="text-muted">Subtotal ({cart.count} items)</dt>
          <dd className="font-bold text-ink">{rupee(cart.subtotal)}</dd>
        </dl>
        <p className="mt-2 text-xs text-muted">Delivery charges are calculated at checkout. Prices shown are indicative.</p>
        <button type="button" disabled className="mt-5 h-12 w-full cursor-not-allowed rounded-lg bg-navy/40 font-semibold text-white">
          Checkout — coming soon
        </button>
      </aside>
    </div>
  );
}
