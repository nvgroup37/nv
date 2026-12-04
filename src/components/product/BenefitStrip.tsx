import { ChefHat, Clock, Leaf, Package, ScrollText, ShieldCheck, Snowflake } from "lucide-react";
import type { BenefitIcon } from "@/data/product-details";

const icons: Record<BenefitIcon, typeof Leaf> = {
  leaf: Leaf,
  recipe: ScrollText,
  shield: ShieldCheck,
  package: Package,
  snow: Snowflake,
  clock: Clock,
  chef: ChefHat,
};

/** Benefits come from product-type data — not every benefit is shown on every product. */
export function BenefitStrip({ items }: { items: { icon: BenefitIcon; label: string }[] }) {
  return (
    <ul className="grid gap-y-4 rounded-[14px] bg-[linear-gradient(100deg,#fef8ef_0%,#fefaf4_60%,#fdf5ea_100%)] px-4 py-4 ring-1 sm:px-6 sm:py-5 ring-[#f6ead6] sm:grid-cols-3" aria-label="Product benefits">
      {items.map(({ icon, label }, i) => {
        const Icon = icons[icon];
        return (
          <li key={label} className={`flex items-center gap-3.5 sm:justify-center ${i > 0 ? "sm:border-l sm:border-[#f0dfc4]" : ""}`}>
            <span className="grid size-12 shrink-0 sm:size-[56px] place-items-center rounded-full bg-white shadow-card">
              <Icon className={`size-[26px] ${icon === "leaf" ? "text-success" : icon === "snow" ? "text-blue" : "text-navy"}`} strokeWidth={1.7} aria-hidden />
            </span>
            <span className="text-[15px] font-medium leading-snug text-navy">{label}</span>
          </li>
        );
      })}
    </ul>
  );
}
