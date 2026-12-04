"use client";

import { createPersistedStore, useStore } from "@/lib/store";

const MAX = 12;
const store = createPersistedStore<string[]>("nv-recent-v1", []);

export const recordView = (id: string) => store.set((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, MAX));

export function useRecentlyViewed() {
  return useStore(store);
}
