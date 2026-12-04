"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny persisted store built on useSyncExternalStore.
 * Keeps cart / wishlist / location in localStorage without adding a state
 * library. Phase 4 can swap the persistence layer for Supabase without
 * touching components, which only use the hooks below.
 */
export function createPersistedStore<T>(
  key: string,
  initial: T,
  /** Optional one-time migration from an older storage key. */
  legacy?: { key: string; migrate: (old: unknown) => T },
) {
  let state = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();

  const hydrate = () => {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) state = JSON.parse(raw) as T;
      else if (legacy) {
        const old = window.localStorage.getItem(legacy.key);
        if (old) {
          state = legacy.migrate(JSON.parse(old));
          window.localStorage.setItem(key, JSON.stringify(state));
          window.localStorage.removeItem(legacy.key);
        }
      }
    } catch {
      /* corrupted storage — fall back to initial */
    }
  };

  const emit = () => listeners.forEach((l) => l());

  return {
    get: () => {
      hydrate();
      return state;
    },
    set: (next: T | ((prev: T) => T)) => {
      hydrate();
      state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(state));
      } catch {
        /* storage full / private mode — keep in memory */
      }
      emit();
    },
    subscribe: (l: () => void) => {
      listeners.add(l);
      const onStorage = (e: StorageEvent) => {
        if (e.key === key) {
          hydrated = false;
          hydrate();
          emit();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(l);
        window.removeEventListener("storage", onStorage);
      };
    },
    initial,
  };
}

export function useStore<T>(store: ReturnType<typeof createPersistedStore<T>>) {
  return useSyncExternalStore(store.subscribe, store.get, () => store.initial);
}
