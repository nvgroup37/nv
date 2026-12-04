"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  id: string;
  q: string;
  a: string;
}

/** Accessible disclosure row; height animates via CSS grid-rows (no layout JS). */
export function AccordionRow({ item }: { item: AccordionItem }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  return (
    <div className={`rounded-[9px] bg-white ring-1 transition ${open ? "shadow-card ring-gold/40" : "ring-line hover:ring-blue/25"}`}>
      <h3>
        <button
          type="button"
          id={`${uid}-btn`}
          aria-expanded={open}
          aria-controls={`${uid}-panel`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-5 py-[16px] text-left text-[16px] text-ink"
        >
          {item.q}
          <ChevronDown className={`size-[18px] shrink-0 text-navy transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={2.4} aria-hidden />
        </button>
      </h3>
      <div
        id={`${uid}-panel`}
        role="region"
        aria-labelledby={`${uid}-btn`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="px-5 pb-4 text-[14px] leading-relaxed text-muted">{item.a}</p>
        </div>
      </div>
    </div>
  );
}
