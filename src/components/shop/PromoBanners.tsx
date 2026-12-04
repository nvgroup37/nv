import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { promoBanners } from "@/data/collections";

/** Two configurable promotional banners (content in data/collections.ts, flagged demo). */
export function PromoBanners() {
  const { main, side } = promoBanners;
  return (
    <div className="grid gap-2.5 lg:grid-cols-[1.95fr_1fr]" data-reveal-banner>
      <Link
        href={main.cta.href}
        className="group relative flex h-[156px] overflow-hidden rounded-[10px] bg-cream ring-1 ring-[#f3e6d2]"
      >
        <Image src={main.image} alt={main.imageAlt} fill priority sizes="(min-width:1024px) 66vw, 100vw" className="object-cover object-right transition duration-700 group-hover:scale-[1.03]" />
        <div className="relative flex flex-col justify-center pl-[clamp(20px,2.6vw,36px)]">
          <p className="font-serif text-[21px] font-bold leading-tight text-navy">{main.eyebrow}</p>
          <p className="font-serif text-[34px] font-bold leading-[1.15] text-danger">{main.headline}</p>
          <p className="mt-0.5 text-[15px] text-ink/80">{main.text}</p>
          <span className="mt-3 inline-flex h-[34px] w-fit items-center gap-2 rounded-[6px] bg-navy px-5 text-[14px] font-semibold text-white transition group-hover:bg-blue">
            {main.cta.label}
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </Link>
      <Link href={side.cta.href} className="group relative flex h-[156px] overflow-hidden rounded-[10px] bg-navy">
        <Image src={side.image} alt={side.imageAlt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover object-right transition duration-700 group-hover:scale-[1.03]" />
        <div className="relative flex flex-col justify-center pl-[clamp(18px,1.9vw,28px)]">
          <p className="font-serif text-[22px] font-bold leading-tight text-white">{side.eyebrow}</p>
          <p className="font-serif text-[24px] font-bold leading-tight text-gold">{side.headline}</p>
          <p className="mt-1 text-[14px] text-white/85">{side.text}</p>
          <span className="mt-3 inline-flex h-[34px] w-fit items-center gap-2 rounded-[6px] bg-gold px-5 text-[14px] font-semibold text-navy transition group-hover:bg-[#ffbe3d]">
            {side.cta.label}
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </Link>
    </div>
  );
}
