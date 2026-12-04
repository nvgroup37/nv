"use client";

import { useMemo } from "react";
import { createPersistedStore, useStore } from "@/lib/store";
import { productBySlug, variantById } from "@/data/products";

/** One line per product + pack size. Phase 4 checkout consumes `useCart().items`. */
export interface CartLine {
  productId: string;
  variantId: string;
  qty: number;
}

export const MAX_QTY_PER_LINE = 20;

const resolveVariant = (productId: string, variantId?: string) => {
  const p = productBySlug(productId);
  return p ? variantById(p, variantId).id : variantId ?? "";
};

const cartStore = createPersistedStore<CartLine[]>("nv-cart-v2", [], {
  key: "nv-cart-v1",
  migrate: (old) =>
    Array.isArray(old)
      ? old
          .filter((l): l is { productId: string; qty: number } => typeof l?.productId === "string" && typeof l?.qty === "number")
          .map((l) => ({ productId: l.productId, variantId: resolveVariant(l.productId), qty: l.qty }))
      : [],
});

const same = (l: CartLine, productId: string, variantId: string) => l.productId === productId && l.variantId === variantId;

export const cartActions = {
  /** Adds or increments; never creates duplicate rows for the same product + variant. */
  add(productId: string, qty = 1, variantId?: string) {
    const vid = resolveVariant(productId, variantId);
    cartStore.set((lines) => {
      const found = lines.find((l) => same(l, productId, vid));
      if (found) return lines.map((l) => (same(l, productId, vid) ? { ...l, qty: Math.min(MAX_QTY_PER_LINE, l.qty + qty) } : l));
      return [...lines, { productId, variantId: vid, qty: Math.min(MAX_QTY_PER_LINE, Math.max(1, qty)) }];
    });
  },
  setQty(productId: string, qty: number, variantId?: string) {
    const vid = resolveVariant(productId, variantId);
    cartStore.set((lines) =>
      qty <= 0
        ? lines.filter((l) => !same(l, productId, vid))
        : lines.map((l) => (same(l, productId, vid) ? { ...l, qty: Math.min(MAX_QTY_PER_LINE, qty) } : l)),
    );
  },
  remove(productId: string, variantId?: string) {
    const vid = resolveVariant(productId, variantId);
    cartStore.set((lines) => lines.filter((l) => !same(l, productId, vid)));
  },
  clear() {
    cartStore.set([]);
  },
};

export function useCart() {
  const lines = useStore(cartStore);
  return useMemo(() => {
    const items = lines
      .map((l) => {
        const product = productBySlug(l.productId);
        return { ...l, product, variant: product ? variantById(product, l.variantId) : undefined };
      })
      .filter((l): l is typeof l & { product: NonNullable<typeof l.product>; variant: NonNullable<typeof l.variant> } =>
        Boolean(l.product && l.variant),
      );
    const count = items.reduce((n, l) => n + l.qty, 0);
    const subtotal = items.reduce((n, l) => n + (l.variant.price ?? 0) * l.qty, 0);
    const qtyOf = (productId: string, variantId?: string) => {
      const vid = resolveVariant(productId, variantId);
      return lines.find((l) => same(l, productId, vid))?.qty ?? 0;
    };
    return { items, count, subtotal, qtyOf, ...cartActions };
  }, [lines]);
}
