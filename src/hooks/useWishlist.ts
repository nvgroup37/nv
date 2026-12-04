"use client";

import { useMemo } from "react";
import { createPersistedStore, useStore } from "@/lib/store";

const wishlistStore = createPersistedStore<string[]>("nv-wishlist-v1", []);

export function useWishlist() {
  const ids = useStore(wishlistStore);
  return useMemo(
    () => ({
      ids,
      count: ids.length,
      has: (id: string) => ids.includes(id),
      /** Returns true when the product is now saved. */
      toggle: (id: string) => {
        const adding = !ids.includes(id);
        wishlistStore.set((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
        return adding;
      },
    }),
    [ids],
  );
}
