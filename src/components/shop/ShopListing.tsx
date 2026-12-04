"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, LayoutGrid, List, SearchX, SlidersHorizontal, X } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Product } from "@/types/catalog";
import { products as allProducts, productTypeLabel } from "@/data/products";
import {
  CHIPS,
  SORT_OPTIONS,
  activeFilterCount,
  emptyState,
  parseState,
  runQuery,
  serializeState,
  type CatalogState,
} from "@/lib/catalog-query";
import { ProductCard, rupee } from "@/components/commerce/ProductCard";
import { CategorySidebar } from "./CategorySidebar";
import { FilterPanel, TAG_LABELS } from "./FilterPanel";

gsap.registerPlugin(useGSAP);

export interface ListingScope {
  category?: string;
  subcategory?: string;
  /** Explicit product ids (collections). */
  productIds?: string[];
  emptyMessage?: string;
}

function Pagination({ page, pageCount, onPage }: { page: number; pageCount: number; onPage: (p: number) => void }) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);
  const btn = "grid h-10 min-w-10 place-items-center rounded-lg px-3 text-[14px] font-semibold transition";
  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-1.5">
      <button type="button" disabled={page === 1} onClick={() => onPage(page - 1)} className={`${btn} text-navy ring-1 ring-line hover:bg-soft disabled:opacity-40`} aria-label="Previous page">
        <ChevronLeft className="size-4" aria-hidden />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPage(p)}
          aria-current={p === page ? "page" : undefined}
          aria-label={`Page ${p}`}
          className={`${btn} ${p === page ? "bg-navy text-white" : "text-navy ring-1 ring-line hover:bg-soft"}`}
        >
          {p}
        </button>
      ))}
      <button type="button" disabled={page === pageCount} onClick={() => onPage(page + 1)} className={`${btn} text-navy ring-1 ring-line hover:bg-soft disabled:opacity-40`} aria-label="Next page">
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </nav>
  );
}

function EmptyState({ state, message, onClear }: { state: CatalogState; message?: string; onClear: () => void }) {
  const filtered = activeFilterCount(state) > 0;
  return (
    <div className="grid place-items-center rounded-[12px] bg-cream px-6 py-16 text-center ring-1 ring-[#f3e6d2]">
      <SearchX className="size-10 text-gold-deep" strokeWidth={1.6} aria-hidden />
      <h2 className="mt-3 font-serif text-2xl font-bold text-navy">
        {state.q ? `No results for “${state.q}”` : filtered ? "No products match these filters" : "Nothing here yet"}
      </h2>
      <p className="mt-2 max-w-md text-[14.5px] text-muted">
        {message ?? (state.q ? "Check the spelling or try a broader term like “pickle”, “batter” or “millet”." : "Try removing a filter or browse another category.")}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {filtered && (
          <button type="button" onClick={onClear} className="h-10 rounded-lg bg-navy px-5 text-[14px] font-semibold text-white hover:bg-blue">
            {state.q ? "Clear search & filters" : "Clear filters"}
          </button>
        )}
        <Link href="/shop" className="grid h-10 place-items-center rounded-lg bg-gold px-5 text-[14px] font-semibold text-navy hover:bg-[#ffbe3d]">
          Browse all products
        </Link>
      </div>
    </div>
  );
}

export function ShopListing({ scope, initial }: { scope: ListingScope; initial: CatalogState }) {
  const [state, setState] = useState<CatalogState>(initial);
  const gridRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const d = drawerRef.current;
    if (!d) return;
    if (drawer && !d.open) d.showModal();
    if (!drawer && d.open) d.close();
  }, [drawer]);
  const topRef = useRef<HTMLDivElement>(null);

  const scoped: Product[] = useMemo(() => {
    if (scope.productIds) return scope.productIds.map((id) => allProducts.find((p) => p.id === id)).filter((p): p is Product => !!p);
    return allProducts.filter((p) => (!scope.category || p.category === scope.category) && (!scope.subcategory || p.subcategory === scope.subcategory));
  }, [scope.category, scope.subcategory, scope.productIds]);

  const result = useMemo(() => runQuery(scoped, state), [scoped, state]);
  const scopeBounds = useMemo(() => runQuery(scoped, { ...emptyState(), q: state.q }).priceBounds, [scoped, state.q]);
  const sizes = useMemo(() => [...new Set(scoped.map((p) => p.packSize).filter((s): s is string => !!s))].sort(), [scoped]);

  /* URL ⇄ state. History API keeps it client-side (no server round trip). */
  const pushUrl = useCallback((s: CatalogState, mode: "push" | "replace") => {
    const url = `${window.location.pathname}${serializeState(s)}`;
    if (url !== `${window.location.pathname}${window.location.search}`) window.history[mode === "push" ? "pushState" : "replaceState"](null, "", url);
  }, []);

  useEffect(() => {
    // Static/ISR pages render without query params: hydrate filters from the real URL.
    const fromUrl = parseState(new URLSearchParams(window.location.search));
    if (serializeState(fromUrl) !== serializeState(initial)) setState(fromUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onPop = () => setState(parseState(new URLSearchParams(window.location.search)));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /** Any filter change resets to page 1. */
  const update = (patch: Partial<CatalogState>) => {
    const next = { ...state, ...patch, page: "page" in patch ? patch.page! : 1 };
    setState(next);
    pushUrl(next, "replace");
  };
  const goPage = (page: number) => {
    const next = { ...state, page };
    setState(next);
    pushUrl(next, "push");
    topRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };
  const clearAll = () => update({ ...emptyState(), view: state.view, sort: state.sort });

  /* Grid entrance on result change */
  const resultKey = result.items.map((p) => p.id).join("|") + state.view;
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(gridRef.current?.children ?? [], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", stagger: 0.025 });
      });
      return () => mm.revert();
    },
    { dependencies: [resultKey], scope: gridRef },
  );

  /* Active filter pills */
  const pills: { key: string; label: string; remove: () => void }[] = [
    ...(state.q ? [{ key: "q", label: `“${state.q}”`, remove: () => update({ q: "" }) }] : []),
    ...(state.chip !== "all" ? [{ key: "chip", label: CHIPS.find((c) => c.key === state.chip)!.label, remove: () => update({ chip: "all" }) }] : []),
    ...state.types.map((t) => ({ key: `t-${t}`, label: productTypeLabel(t), remove: () => update({ types: state.types.filter((x) => x !== t) }) })),
    ...state.diet.map((d) => ({ key: `d-${d}`, label: d === "vegetarian" ? "Vegetarian" : "Non-Vegetarian", remove: () => update({ diet: state.diet.filter((x) => x !== d) }) })),
    ...state.tags.map((t) => ({ key: `g-${t}`, label: TAG_LABELS[t], remove: () => update({ tags: state.tags.filter((x) => x !== t) }) })),
    ...state.sizes.map((s) => ({ key: `s-${s}`, label: s, remove: () => update({ sizes: state.sizes.filter((x) => x !== s) }) })),
    ...(state.min !== undefined || state.max !== undefined
      ? [{ key: "price", label: `${rupee(state.min ?? scopeBounds?.min ?? 0)} – ${rupee(state.max ?? scopeBounds?.max ?? 0)}`, remove: () => update({ min: undefined, max: undefined }) }]
      : []),
  ];

  const visibleChips = CHIPS.filter((c) => c.key === "all" || (result.facets.chips[c.key] ?? 0) > 0 || state.chip === c.key);

  return (
    <div className="grid items-start gap-[clamp(14px,1.3vw,20px)] lg:grid-cols-[clamp(230px,16vw,248px)_1fr]">
      <aside className="space-y-3.5 max-lg:hidden" aria-label="Categories and filters">
        <CategorySidebar activeCategory={scope.category} activeSub={scope.subcategory} />
        <FilterPanel state={state} result={result} scopeBounds={scopeBounds} sizes={sizes} onChange={update} onClear={clearAll} />
      </aside>

      {/* Phone/tablet: the same sidebar inside a slide-in drawer */}
      <dialog
        ref={drawerRef}
        onClose={() => setDrawer(false)}
        onClick={(e) => e.target === drawerRef.current && setDrawer(false)}
        aria-label="Categories and filters"
        className="m-0 ml-auto h-dvh max-h-none w-[min(380px,92vw)] max-w-none bg-page p-0 backdrop:bg-navy-deep/40 lg:hidden"
        data-lenis-prevent
      >
        {drawer && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3">
              <p className="font-serif text-[20px] font-bold text-navy">Filters</p>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-10 place-items-center rounded-full text-navy hover:bg-soft">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="flex-1 space-y-3.5 overflow-y-auto p-3.5">
              <CategorySidebar activeCategory={scope.category} activeSub={scope.subcategory} />
              <FilterPanel state={state} result={result} scopeBounds={scopeBounds} sizes={sizes} onChange={update} onClear={clearAll} />
            </div>
            <div className="border-t border-line bg-white p-3.5 pb-[calc(env(safe-area-inset-bottom)+14px)]">
              <button
                type="button"
                onClick={() => setDrawer(false)}
                className="h-12 w-full rounded-[9px] bg-navy text-[15.5px] font-semibold text-white hover:bg-blue"
              >
                Show {result.total} product{result.total === 1 ? "" : "s"}
              </button>
            </div>
          </div>
        )}
      </dialog>

      <div ref={topRef} className="@container min-w-0 scroll-mt-44">
        {/* chips + sort */}
        <div className="flex flex-col-reverse gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="no-scrollbar -mx-4 flex gap-[7px] overflow-x-auto px-4 sm:mx-0 sm:px-0 lg:flex-wrap" role="group" aria-label="Quick filters">
            {visibleChips.map((c) => {
              const active = state.chip === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ chip: active && c.key !== "all" ? "all" : c.key })}
                  className={`h-[34px] shrink-0 rounded-full px-3 text-[13px] font-medium transition ${
                    active ? "bg-navy text-white shadow-sm" : "bg-white text-ink/85 ring-1 ring-line hover:text-navy hover:ring-blue/40"
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawer(true)}
            className="flex h-[38px] flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 text-[14px] font-semibold text-navy ring-1 ring-line hover:ring-blue/40 sm:flex-none lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden />
            Filters
            {activeFilterCount(state) - (state.chip !== "all" ? 1 : 0) - (state.q ? 1 : 0) > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-gold text-[11px] font-bold text-navy">
                {activeFilterCount(state) - (state.chip !== "all" ? 1 : 0) - (state.q ? 1 : 0)}
              </span>
            )}
          </button>
          <label className="flex flex-1 shrink-0 items-center justify-end gap-2.5 text-[14px] text-ink/80 sm:flex-none">
            <span className="max-sm:sr-only">Sort by</span>
            <span className="relative w-full sm:w-auto">
              <select
                value={state.sort}
                onChange={(e) => update({ sort: e.target.value as CatalogState["sort"] })}
                className="h-[38px] w-full min-w-[150px] appearance-none rounded-lg sm:w-[170px] bg-white pl-3.5 pr-9 text-[14px] font-medium text-navy ring-1 ring-line outline-none focus:ring-blue/50"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronLeft className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 -rotate-90 text-navy" aria-hidden />
            </span>
          </label>
          </div>
        </div>

        {/* count + view */}
        <div className="mt-3.5 flex items-center justify-between gap-3">
          <p className="text-[13px] text-ink/75 sm:text-[14px]" role="status" aria-live="polite">
            {result.total ? `Showing ${result.from} - ${result.to} of ${result.total} products` : "No products found"}
          </p>
          <div className="flex overflow-hidden rounded-lg ring-1 ring-line" role="group" aria-label="Layout">
            {(["grid", "list"] as const).map((v) => {
              const Icon = v === "grid" ? LayoutGrid : List;
              return (
                <button
                  key={v}
                  type="button"
                  aria-pressed={state.view === v}
                  aria-label={`${v === "grid" ? "Grid" : "List"} view`}
                  onClick={() => update({ view: v, page: state.page })}
                  className={`grid h-9 w-11 place-items-center transition ${state.view === v ? "bg-[#e3edf8] text-navy" : "bg-white text-muted hover:text-navy"}`}
                >
                  <Icon className="size-[18px]" aria-hidden />
                </button>
              );
            })}
          </div>
        </div>

        {pills.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label="Active filters">
            {pills.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={p.remove}
                className="flex h-8 items-center gap-1.5 rounded-full bg-gold-soft px-3 text-[13px] font-medium text-navy ring-1 ring-gold/30 hover:bg-gold/30"
                aria-label={`Remove filter ${p.label}`}
              >
                {p.label}
                <X className="size-3.5" aria-hidden />
              </button>
            ))}
            <button type="button" onClick={clearAll} className="ml-1 text-[13px] font-semibold text-blue hover:underline">
              Clear all
            </button>
          </div>
        )}

        <div className="mt-3.5">
          {result.total === 0 ? (
            <EmptyState state={state} message={activeFilterCount(state) ? undefined : scope.emptyMessage} onClear={clearAll} />
          ) : (
            <div
              ref={gridRef}
              className={
                state.view === "grid"
                  ? "grid grid-cols-2 gap-[clamp(10px,1vw,16px)] @[520px]:grid-cols-3 @[720px]:grid-cols-4 @[900px]:grid-cols-5 @[1060px]:grid-cols-6"
                  : "space-y-3"
              }
            >
              {result.items.map((p, i) => (
                <ProductCard key={p.id} product={p} layout={state.view} priority={i < 6 && result.page === 1} />
              ))}
            </div>
          )}
        </div>

        <Pagination page={result.page} pageCount={result.pageCount} onPage={goPage} />
        <p className="mt-6 text-center text-[12px] text-muted">
          Prices, pack sizes and offers shown are indicative and will be confirmed before launch. Product photos are representative.
        </p>
      </div>
    </div>
  );
}
