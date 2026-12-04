"use client";

import { useEffect, useState } from "react";
import { rupee } from "@/components/commerce/ProductCard";

/** Dual-thumb price slider built from two native range inputs (keyboard accessible). */
export function PriceRange({
  bounds,
  min,
  max,
  onChange,
}: {
  bounds: { min: number; max: number };
  min?: number;
  max?: number;
  onChange: (min?: number, max?: number) => void;
}) {
  const lo0 = bounds.min;
  const hi0 = bounds.max;
  const [lo, setLo] = useState(min ?? lo0);
  const [hi, setHi] = useState(max ?? hi0);

  useEffect(() => {
    setLo(min ?? lo0);
    setHi(max ?? hi0);
  }, [min, max, lo0, hi0]);

  const commit = (l: number, h: number) => onChange(l <= lo0 ? undefined : l, h >= hi0 ? undefined : h);
  const span = Math.max(1, hi0 - lo0);
  const pct = (v: number) => ((v - lo0) / span) * 100;
  const thumb =
    "pointer-events-none absolute inset-x-0 top-1/2 h-0 w-full -translate-y-1/2 appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-navy [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-navy";

  return (
    <div>
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
        <div className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-navy" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input
          type="range"
          aria-label="Minimum price"
          min={lo0}
          max={hi0}
          step={10}
          value={lo}
          onChange={(e) => {
            const v = Math.min(Number(e.target.value), hi - 10);
            setLo(v);
            commit(v, hi);
          }}
          className={thumb}
        />
        <input
          type="range"
          aria-label="Maximum price"
          min={lo0}
          max={hi0}
          step={10}
          value={hi}
          onChange={(e) => {
            const v = Math.max(Number(e.target.value), lo + 10);
            setHi(v);
            commit(lo, v);
          }}
          className={thumb}
        />
      </div>
      <p className="mt-2 text-[13px] text-ink/80" aria-live="polite">
        {rupee(lo)} – {rupee(hi)}
      </p>
    </div>
  );
}
