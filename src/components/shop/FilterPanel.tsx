"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown, Info } from "lucide-react";
import type { ProductTag, ProductType } from "@/types/catalog";
import type { CatalogState, QueryResult } from "@/lib/catalog-query";
import { PriceRange } from "./PriceRange";

const TYPE_OPTIONS: { value: ProductType; label: string }[] = [
  { value: "gravy-base", label: "Gravy Base" },
  { value: "gravy-sauce", label: "Gravy Sauce" },
  { value: "marinade", label: "Marinade" },
  { value: "pickle", label: "Pickle" },
  { value: "karam-podi", label: "Karam Podi" },
  { value: "instant-food", label: "Instant Food" },
  { value: "batter", label: "Batter" },
];

export const TAG_LABELS: Record<ProductTag, string> = {
  bestseller: "Bestseller",
  new: "New Arrival",
  traditional: "Traditional",
  spicy: "Spicy",
  mild: "Mild",
  millet: "Millet",
  "ready-to-cook": "Ready to Cook",
  fresh: "Fresh",
  "on-offer": "On Offer",
};

function Section({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-t border-line/70">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between px-3.5 py-3 text-[14.5px] font-semibold text-navy"
        >
          {title}
          <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      </h3>
      <div id={id} hidden={!open} className="px-3.5 pb-3.5">
        {children}
      </div>
    </div>
  );
}

function CheckList<T extends string>({
  options,
  selected,
  counts,
  onToggle,
}: {
  options: { value: T; label: string }[];
  selected: T[];
  counts: Record<string, number>;
  onToggle: (v: T) => void;
}) {
  return (
    <ul className="space-y-1">
      {options.map((o) => {
        const n = counts[o.value] ?? 0;
        const checked = selected.includes(o.value);
        const disabled = !n && !checked;
        return (
          <li key={o.value}>
            <label className={`flex cursor-pointer items-center gap-2.5 py-[3px] text-[13.5px] ${disabled ? "cursor-not-allowed opacity-45" : "text-ink/85 hover:text-navy"}`}>
              <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={() => onToggle(o.value)}
                aria-label={`${o.label}, ${n} products`}
                className="size-4 rounded border-line accent-[#0a3a73]"
              />
              <span className="flex-1">{o.label}</span>
              <span className="text-[12px] text-muted" aria-hidden>{n}</span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function FilterPanel({
  state,
  result,
  scopeBounds,
  sizes,
  onChange,
  onClear,
}: {
  state: CatalogState;
  result: QueryResult;
  scopeBounds: { min: number; max: number } | null;
  sizes: string[];
  onChange: (patch: Partial<CatalogState>) => void;
  onClear: () => void;
}) {
  const tagOptions = (Object.keys(TAG_LABELS) as ProductTag[])
    .filter((t) => (result.facets.tags[t] ?? 0) > 0 || state.tags.includes(t))
    .map((t) => ({ value: t, label: TAG_LABELS[t] }));
  const typeOptions = TYPE_OPTIONS.filter((o) => (result.facets.types[o.value] ?? 0) > 0 || state.types.includes(o.value));

  return (
    <section className="rounded-[10px] bg-white ring-1 ring-line" aria-labelledby="filters-heading">
      <div className="flex items-center justify-between px-3.5 py-3">
        <h2 id="filters-heading" className="text-[15.5px] font-bold text-navy">
          Filters
        </h2>
        <button type="button" onClick={onClear} className="text-[13px] font-semibold text-blue hover:underline">
          Clear All
        </button>
      </div>

      {typeOptions.length > 1 && (
        <Section title="Product Type">
          <CheckList options={typeOptions} selected={state.types} counts={result.facets.types} onToggle={(v) => onChange({ types: toggle(state.types, v) })} />
        </Section>
      )}

      <Section title="Dietary Preference">
        <CheckList
          options={[
            { value: "vegetarian" as const, label: "Vegetarian" },
            { value: "non-vegetarian" as const, label: "Non-Vegetarian" },
          ]}
          selected={state.diet}
          counts={result.facets.diet}
          onToggle={(v) => onChange({ diet: toggle(state.diet, v) })}
        />
        <p className="mt-2 text-[11.5px] leading-snug text-muted">Based on product names. Gravies and marinades are listed once confirmed.</p>
      </Section>

      <Section title="Price Range">
        {scopeBounds ? (
          <PriceRange bounds={scopeBounds} min={state.min} max={state.max} onChange={(min, max) => onChange({ min, max })} />
        ) : (
          <p className="text-[13px] text-muted">No prices available.</p>
        )}
      </Section>

      {tagOptions.length > 0 && (
        <Section title="Product Tags" defaultOpen={false}>
          <CheckList options={tagOptions} selected={state.tags} counts={result.facets.tags} onToggle={(v) => onChange({ tags: toggle(state.tags, v) })} />
        </Section>
      )}

      {sizes.length > 0 && (
        <Section title="Packaging Size" defaultOpen={false}>
          <CheckList options={sizes.map((s) => ({ value: s, label: s }))} selected={state.sizes} counts={result.facets.sizes} onToggle={(v) => onChange({ sizes: toggle(state.sizes, v) })} />
        </Section>
      )}

      <Section title="Availability" defaultOpen={false}>
        <p className="flex gap-2 text-[12.5px] leading-snug text-muted">
          <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          Live stock filters turn on once inventory is connected.
        </p>
      </Section>
    </section>
  );
}
