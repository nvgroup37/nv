"use client";

import { useMemo } from "react";
import { createPersistedStore, useStore } from "@/lib/store";
import { productBySlug } from "@/data/products";

export interface CartLine {
  productId: string;
  qty: number;
}

const MAX_QTY = 20;
const cartStore = createPersistedStore<CartLine[]>("nv-cart-v1", []);

export const cartActions = {
  add(productId: string, qty = 1) {
    cartStore.set((lines) => {
      const found = lines.find((l) => l.productId === productId);
      if (found) return lines.map((l) => (l.productId === productId ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l));
      return [...lines, { productId, qty: Math.min(MAX_QTY, qty) }];
    });
  },
  setQty(productId: string, qty: number) {
    cartStore.set((lines) =>
      qty <= 0
        ? lines.filter((l) => l.productId !== productId)
        : lines.map((l) => (l.productId === productId ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    );
  },
  remove(productId: string) {
    cartStore.set((lines) => lines.filter((l) => l.productId !== productId));
  },
  clear() {
    cartStore.set([]);
  },
};

export function useCart() {
  const lines = useStore(cartStore);
  return useMemo(() => {
    const items = lines
      .map((l) => ({ ...l, product: productBySlug(l.productId) }))
      .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product));
    const count = items.reduce((n, l) => n + l.qty, 0);
    const subtotal = items.reduce((n, l) => n + (l.product.commercials?.price ?? 0) * l.qty, 0);
    const qtyOf = (id: string) => lines.find((l) => l.productId === id)?.qty ?? 0;
    return { items, count, subtotal, qtyOf, ...cartActions };
  }, [lines]);
}
