"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { suggest } from "@/lib/search";
import { categoryBySlug } from "@/data/categories";

/** Header search: debounced suggestions (ARIA combobox), Enter → /shop?q=… */
export function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const listId = useId();
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const blurTimer = useRef<number | undefined>(undefined);

  // Keep the box in sync with the current search when on the shop page.
  useEffect(() => {
    if (pathname === "/shop") setQ(params.get("q") ?? "");
  }, [pathname, params]);

  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(q), 120);
    return () => window.clearTimeout(t);
  }, [q]);

  const results = useMemo(() => (debounced.trim() ? suggest(debounced, 6) : []), [debounced]);
  const showList = open && debounced.trim().length > 0;
  // last option = "see all results"
  const optionCount = results.length + (results.length ? 1 : 0);

  const go = (term: string) => {
    setOpen(false);
    setActive(-1);
    const t = term.trim();
    router.push(t ? `/shop?q=${encodeURIComponent(t)}` : "/shop");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (active >= 0 && active < results.length) return go(results[active].name);
    go(q);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!showList || !optionCount) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % optionCount);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? optionCount - 1 : i - 1));
    }
  };

  return (
    <form role="search" onSubmit={submit} className="relative flex h-[44px] w-full flex-1 lg:h-[48px] lg:max-w-[580px]">
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted" aria-hidden />
      <input
        id="site-search"
        type="search"
        autoComplete="off"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => (blurTimer.current = window.setTimeout(() => setOpen(false), 120))}
        onKeyDown={onKey}
        placeholder="Search for pickles, gravies, batters, premixes..."
        role="combobox"
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        className="h-full w-full rounded-l-[9px] border border-r-0 border-line bg-soft/70 pl-10 pr-9 text-[14px] text-ink outline-none transition placeholder:text-[#8a94a6] focus:border-blue/50 focus:bg-white [&::-webkit-search-cancel-button]:hidden"
      />
      {q && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setQ("");
            setOpen(false);
            document.getElementById("site-search")?.focus();
          }}
          className="absolute right-[56px] top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-line hover:text-navy"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      )}
      <button type="submit" aria-label="Search" className="grid w-[50px] shrink-0 place-items-center rounded-r-[9px] bg-blue text-white transition hover:bg-navy">
        <Search className="size-[19px]" strokeWidth={2.4} />
      </button>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          onMouseDown={() => window.clearTimeout(blurTimer.current)}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border border-line bg-white py-1.5 shadow-lift"
        >
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-muted">No products match “{debounced}”. Try “pickle”, “batter” or “millet”.</li>
          ) : (
            <>
              {results.map((p, i) => (
                <li
                  key={p.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onClick={() => go(p.name)}
                  className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm ${i === active ? "bg-soft" : "hover:bg-soft"}`}
                >
                  <span className="font-medium text-navy">{p.name}</span>
                  <span className="shrink-0 text-xs text-muted">{categoryBySlug(p.category)?.name}</span>
                </li>
              ))}
              <li
                id={`${listId}-${results.length}`}
                role="option"
                aria-selected={active === results.length}
                onClick={() => go(debounced)}
                className={`cursor-pointer border-t border-line px-4 py-2.5 text-sm font-semibold text-blue ${active === results.length ? "bg-soft" : "hover:bg-soft"}`}
              >
                See all results for “{debounced}”
              </li>
            </>
          )}
        </ul>
      )}
    </form>
  );
}
