import Image from "next/image";
import { ArrowRight, Check, CookingPot, Leaf as LeafIcon, Settings, Truck, Package } from "lucide-react";
import { qualityClaims, qualitySteps } from "@/data/site";
import { Leaf } from "@/components/ui/Leaf";

const stepIcons = { leaf: LeafIcon, bowl: CookingPot, cog: Settings, jar: Package, truck: Truck };

export function QualitySection() {
  return (
    <section aria-labelledby="quality-heading" className="relative pt-8">
      <Leaf className="pointer-events-none absolute -left-3 top-10 w-24 -rotate-[30deg]" />
      <Leaf className="pointer-events-none absolute -left-6 bottom-0 w-28 rotate-[60deg] opacity-70" tone="#9bbf86" />
      <Leaf className="pointer-events-none absolute right-2 top-0 w-24 -scale-x-100 rotate-12" />
      <div className="container-nv">
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[18px] bg-[linear-gradient(100deg,#fef8ef_0%,#fefaf4_55%,#fdf6ec_100%)] px-[clamp(20px,3vw,44px)] py-6 ring-1 ring-[#f6ead6] sm:py-8 lg:grid-cols-[1fr_minmax(400px,500px)]">
          <div>
            <h2 id="quality-heading" data-reveal className="font-serif text-[clamp(34px,3.3vw,48px)] font-bold leading-tight text-navy">
              Quality at <span className="text-gold-deep">every step</span>
            </h2>
            <p data-reveal className="mt-2 text-[15px] text-ink/80 sm:text-[16.5px]">
              From the finest ingredients to your home, we ensure purity, taste and tradition.
            </p>

            <ol className="mt-6 grid grid-cols-3 items-start gap-y-6 sm:mt-8 sm:grid-cols-5 sm:gap-y-0" aria-label="Our quality process">
              {qualitySteps.map((s, i) => {
                const Icon = stepIcons[s.icon];
                return (
                  <li key={s.id} data-reveal className="relative flex flex-col items-center text-center">
                    <span className="grid size-[68px] place-items-center sm:size-[clamp(84px,8.4vw,124px)] rounded-full bg-white shadow-card ring-1 ring-line/60">
                      <Icon
                        className={`size-7 sm:size-[clamp(34px,3.2vw,48px)] ${s.icon === "leaf" ? "text-[#4e9a3a]" : "text-navy"}`}
                        strokeWidth={1.9}
                        fill={s.icon === "leaf" ? "#5ea845" : "none"}
                        aria-hidden
                      />
                    </span>
                    <span className="mt-2.5 max-w-[140px] px-1 text-[13px] font-medium sm:mt-3.5 sm:text-[15.5px] leading-snug text-ink">{s.title}</span>
                    {i < qualitySteps.length - 1 && (
                      <ArrowRight
                        className="absolute right-0 top-[calc(clamp(84px,8.4vw,124px)/2)] size-4 max-sm:hidden -translate-y-1/2 translate-x-1/2 text-gold"
                        strokeWidth={2.4}
                        aria-hidden
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div data-reveal className="grid grid-cols-1 overflow-hidden sm:grid-cols-[40%_1fr] rounded-[14px] bg-[#f3f7fb] shadow-card ring-1 ring-white">
            <div className="relative min-h-[200px] sm:min-h-[320px]">
              <Image
                src="/images/quality/quality-spices.webp"
                alt="Bowl of freshly ground spice mix with turmeric and curry leaves"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-7 pr-5">
              <h3 className="font-serif text-[26px] font-bold leading-[1.2] text-navy">Same Authentic Taste, Every Time</h3>
              <ul className="mt-4 space-y-3">
                {qualityClaims.items.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 text-[14.5px] text-ink/75">
                    <Check className="size-4 shrink-0 text-gold" strokeWidth={3.2} aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
