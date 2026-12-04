"use client";

import { useSyncExternalStore } from "react";
import { CheckCircle2, Heart, Info } from "lucide-react";

type ToastKind = "success" | "wishlist" | "info";
interface ToastItem {
  id: number;
  message: string;
  kind: ToastKind;
}

let toasts: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function toast(message: string, kind: ToastKind = "success") {
  const id = nextId++;
  toasts = [...toasts.slice(-2), { id, message, kind }];
  emit();
  window.setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emit();
  }, 2600);
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const EMPTY: ToastItem[] = [];

export function Toaster() {
  const items = useSyncExternalStore(subscribe, () => toasts, () => EMPTY);
  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed bottom-[calc(env(safe-area-inset-bottom)+88px)] left-1/2 z-[80] w-max max-w-[calc(100vw-32px)] lg:bottom-6 flex -translate-x-1/2 flex-col items-center gap-2"
    >
      {items.map((t) => {
        const Icon = t.kind === "wishlist" ? Heart : t.kind === "info" ? Info : CheckCircle2;
        return (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white shadow-lift animate-[toast-in_.28s_ease-out]"
          >
            <Icon className="size-4 text-gold" aria-hidden />
            {t.message}
          </div>
        );
      })}
      <style>{`@keyframes toast-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
