"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, ChevronRight, Drumstick, Flame, LayoutGrid, Leaf, Soup, Timer, Wheat, Fish } from "lucide-react";
import type { CategorySlug } from "@/types/catalog";
import { categories, categoryHref, subcategoryHref } from "@/data/categories";
import { products } from "@/data/products";

const icons: Record<CategorySlug, typeof Soup> = {
  "gravy-bases-sauces": Soup,
  marinades: Drumstick,
  "veg-pickles": Leaf,
  "non-veg-pickles": Fish,
  "karam-podi": Flame,
  "instant-foods-premixes": Timer,
  "idli-dosa-batters": Wheat,
};

const count = (cat?: string, sub?: string) =>
  products.filter((p) => (!cat || p.category === cat) && (!sub || p.subcategory === sub)).length;

export function CategorySidebar({ activeCategory, activeSub }: { activeCategory?: string; activeSub?: string }) {
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState<string | undefined>(activeCategory);

  const row = (active: boolean) =>
    `flex min-w-0 flex-1 items-center gap-2 rounded-[7px] px-2 py-[7px] text-[13px] leading-tight transition ${
      active ? "bg-gold-soft font-semibold text-navy" : "text-ink/85 hover:bg-soft hover:text-navy"
    }`;

  return (
    <section className="rounded-[10px] bg-white ring-1 ring-line" aria-labelledby="sidebar-categories">
      <h2 className="border-b border-line/70">
        <button
          type="button"
          id="sidebar-categories"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between px-3.5 py-3 text-[15.5px] font-bold text-navy"
        >
          Categories
          <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      </h2>
      {open && (
        <ul className="space-y-0.5 p-1.5">
          <li className="flex">
            <Link href="/shop" aria-current={!activeCategory ? "page" : undefined} className={row(!activeCategory)}>
              <LayoutGrid className="size-[17px] shrink-0 text-gold-deep" aria-hidden />
              <span className="flex-1">All Products</span>
              <span className="text-[12.5px] text-muted">{products.length}</span>
            </Link>
          </li>
          {categories.map((c) => {
            const Icon = icons[c.slug];
            const isActive = activeCategory === c.slug && !activeSub;
            const isOpen = expanded === c.slug;
            const subs = c.subcategories.filter((s) => count(c.slug, s.slug) > 0);
            return (
              <li key={c.slug}>
                <div className="flex items-center">
                  <Link href={categoryHref(c.slug)} aria-current={isActive ? "page" : undefined} className={row(isActive)}>
                    <Icon className="size-4 shrink-0 text-gold-deep" strokeWidth={1.9} aria-hidden />
                    <span className="flex-1">{c.name}</span>
                    <span className="text-[12.5px] text-muted">{count(c.slug)}</span>
                  </Link>
                  {subs.length > 0 && (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? "Collapse" : "Expand"} ${c.name} subcategories`}
                      onClick={() => setExpanded(isOpen ? undefined : c.slug)}
                      className="grid size-6 shrink-0 place-items-center rounded-md text-muted hover:bg-soft hover:text-navy"
                    >
                      <ChevronRight className={`size-3.5 transition ${isOpen ? "rotate-90" : ""}`} aria-hidden />
                    </button>
                  )}
                </div>
                <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <ul className="overflow-hidden pl-8" inert={!isOpen}>
                    {subs.map((s) => {
                      const subActive = activeCategory === c.slug && activeSub === s.slug;
                      return (
                        <li key={s.slug}>
                          <Link
                            href={subcategoryHref(c.slug, s.slug)}
                            aria-current={subActive ? "page" : undefined}
                            className={`flex items-center justify-between rounded-md px-2.5 py-[5px] text-[13.5px] transition ${
                              subActive ? "bg-gold-soft font-semibold text-navy" : "text-muted hover:text-navy"
                            }`}
                          >
                            {s.name}
                            <span className="text-[12px]">{count(c.slug, s.slug)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
