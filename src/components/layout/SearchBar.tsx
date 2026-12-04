"use client";

import { useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { searchProducts } from "@/data/products";
import { categoryBySlug } from "@/data/categories";

/** Search with a live suggestion list (ARIA combobox) over the 75-product catalogue. */
export function SearchBar() {
  const router = useRouter();
  const listId = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const blurTimer = useRef<number | undefined>(undefined);

  const results = useMemo(() => searchProducts(q).slice(0, 6), [q]);
  const showList = open && q.trim().length > 0;

  const go = (term: string) => {
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(term.trim())}`);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (active >= 0 && results[active]) return go(results[active].name);
    if (q.trim()) go(q);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showList) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(-1, i - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <form role="search" onSubmit={submit} className="relative flex h-[48px] w-full max-w-[560px] flex-1">
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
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
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        className="h-full w-full rounded-l-[9px] border border-r-0 border-line bg-soft/70 pl-4 pr-3 text-[14px] text-ink outline-none transition placeholder:text-[#8a94a6] focus:border-blue/50 focus:bg-white"
      />
      <button
        type="submit"
        aria-label="Search"
        className="grid w-[48px] shrink-0 place-items-center rounded-r-[9px] bg-blue text-white transition hover:bg-navy"
      >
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
            <li className="px-4 py-3 text-sm text-muted">No products match “{q}”.</li>
          ) : (
            results.map((p, i) => (
              <li
                key={p.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                onClick={() => go(p.name)}
                className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm ${i === active ? "bg-soft" : "hover:bg-soft"}`}
              >
                <span className="font-medium text-navy">{p.name}</span>
                <span className="text-xs text-muted">{categoryBySlug(p.category)?.name}</span>
              </li>
            ))
          )}
        </ul>
      )}
    </form>
  );
}
