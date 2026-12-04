"use client";

import { Box, Snowflake, Truck, Zap } from "lucide-react";
import { deliveryServices } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { openLocationDialog } from "@/components/commerce/LocationDialog";

const icons = { truck: Truck, zap: Zap, box: Box, snow: Snowflake };

export function DeliverySection() {
  return (
    <section aria-labelledby="delivery-heading" className="pt-12">
      <div className="container-nv">
        <SectionHeading
          id="delivery-heading"
          title="Our Delivery Service"
          subtitle="Freshness and flavour delivered, the way you need it"
          action={{ label: "Check Serviceability", onClick: openLocationDialog }}
        />
        <ul className="grid gap-[clamp(10px,1.2vw,18px)] sm:grid-cols-2 lg:grid-cols-4">
          {deliveryServices.items.map((d) => {
            const Icon = icons[d.icon as keyof typeof icons];
            return (
              <li key={d.id} data-reveal className="flex items-center gap-4 rounded-[var(--radius-card)] bg-soft px-4 py-5 ring-1 ring-[#e9f0f6]">
                <span className="grid size-14 sm:size-[70px] shrink-0 place-items-center rounded-full bg-white shadow-card">
                  <Icon
                    className={`size-7 sm:size-9 ${d.icon === "zap" ? "text-gold" : "text-navy"}`}
                    fill={d.icon === "zap" ? "#f7b32b" : "none"}
                    strokeWidth={1.8}
                    aria-hidden
                  />
                </span>
                <div>
                  <h3 className="text-[16.5px] font-semibold text-navy">{d.title}</h3>
                  {d.lines.map((l) => (
                    <p key={l} className="mt-0.5 text-[14px] text-muted">
                      {l}
                    </p>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
