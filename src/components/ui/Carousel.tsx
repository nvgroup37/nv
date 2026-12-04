"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  label: string;
  children: ReactNode;
  /** Tailwind classes for each slide width, e.g. basis for N visible items. */
  itemClassName: string;
  gapClassName?: string;
  /** Keep arrows within the container (for wide layouts with small gutters). */
  insetArrows?: boolean;
}

export function ArrowButton({
  dir,
  onClick,
  disabled,
  label,
  className = "",
}: {
  dir: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
  label: string;
  className?: string;
}) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`grid size-12 place-items-center rounded-full bg-white text-navy shadow-card ring-1 ring-line transition hover:scale-105 hover:shadow-lift disabled:pointer-events-none disabled:opacity-40 ${className}`}
    >
      <Icon className="size-[22px]" strokeWidth={2.6} aria-hidden />
    </button>
  );
}

/**
 * Native scroll-snap carousel: keyboard, touch and trackpad work for free;
 * arrow buttons page by one card. No animation library required.
 */
export function Carousel({ label, children, itemClassName, gapClassName = "gap-4", insetArrows = false }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  const page = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "16") : el.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        className={`no-scrollbar -mx-[var(--bleed,0px)] -my-3 flex snap-x snap-mandatory overflow-x-auto px-[var(--bleed,0px)] py-3 ${gapClassName}`}
        tabIndex={0}
        aria-label={`${label} items`}
      >
        {Array.isArray(children)
          ? children.map((c, i) => (
              <li key={i} className={`shrink-0 snap-start ${itemClassName}`}>
                {c}
              </li>
            ))
          : children}
      </ul>
      <ArrowButton
        dir="prev"
        label={`Previous ${label}`}
        onClick={() => page(-1)}
        disabled={!canPrev}
        className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 max-md:hidden ${insetArrows ? "-translate-x-1/3" : "-translate-x-[calc(100%+6px)] max-[1400px]:-translate-x-1/2"}`}
      />
      <ArrowButton
        dir="next"
        label={`Next ${label}`}
        onClick={() => page(1)}
        disabled={!canNext}
        className={`absolute right-0 top-1/2 z-10 -translate-y-1/2 max-md:hidden ${insetArrows ? "translate-x-1/3" : "translate-x-[calc(100%+6px)] max-[1400px]:translate-x-1/2"}`}
      />
    </div>
  );
}
