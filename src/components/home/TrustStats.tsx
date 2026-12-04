"use client";

import { useRef } from "react";
import { MapPin, ShieldCheck, ShoppingCart, Users } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { trustStats } from "@/data/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const icons = { cart: ShoppingCart, users: Users, pin: MapPin, shield: ShieldCheck };
const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

export function TrustStats() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const obj = { v: 0 };
          el.textContent = "0";
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
            onUpdate: () => (el.textContent = fmt(obj.v)),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Narayan-Varchas at a glance" className="border-b border-line/70 bg-[#f6fafd]">
      <ul className="container-nv grid grid-cols-2 lg:grid-cols-4">
        {trustStats.items.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <li
              key={s.id}
              className={`flex items-center gap-3 px-2 py-5 sm:justify-center sm:gap-4 sm:py-7 max-lg:[&:nth-child(even)]:border-l max-lg:[&:nth-child(even)]:border-line max-lg:[&:nth-child(-n+2)]:border-b max-lg:[&:nth-child(-n+2)]:border-line ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
            >
              <Icon className="size-9 shrink-0 text-gold sm:size-[46px]" strokeWidth={2.3} fill={s.icon === "pin" || s.icon === "shield" ? "#f7b32b" : "none"} stroke={s.icon === "pin" || s.icon === "shield" ? "#fff" : "currentColor"} aria-hidden />
              <div className="leading-tight">
                <p className="text-[20px] font-bold text-navy sm:text-[26px]">
                  <span data-count={s.value}>{fmt(s.value)}</span>
                  {s.suffix}
                </p>
                <p className="mt-0.5 text-[12.5px] text-ink/80 sm:text-[15px]">{s.label}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
