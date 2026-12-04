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
              className={`flex items-center justify-center gap-4 py-7 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
            >
              <Icon className="size-[46px] shrink-0 text-gold" strokeWidth={2.3} fill={s.icon === "pin" || s.icon === "shield" ? "#f7b32b" : "none"} stroke={s.icon === "pin" || s.icon === "shield" ? "#fff" : "currentColor"} aria-hidden />
              <div className="leading-tight">
                <p className="text-[26px] font-bold text-navy">
                  <span data-count={s.value}>{fmt(s.value)}</span>
                  {s.suffix}
                </p>
                <p className="mt-0.5 text-[15px] text-ink/80">{s.label}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
