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
        className="group relative flex h-[150px] overflow-hidden rounded-[10px] bg-cream ring-1 ring-[#f3e6d2] sm:h-[156px]"
      >
        <Image src={main.image} alt={main.imageAlt} fill priority sizes="(min-width:1024px) 66vw, 100vw" className="object-cover object-[85%_50%] transition duration-700 group-hover:scale-[1.03] md:object-right" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#fef9f2_0%,rgba(254,249,242,.92)_45%,rgba(254,249,242,0)_80%)] md:hidden" aria-hidden />
        <div className="relative flex flex-col justify-center pl-[clamp(16px,2.6vw,36px)]">
          <p className="font-serif text-[17px] font-bold leading-tight text-navy sm:text-[21px]">{main.eyebrow}</p>
          <p className="font-serif text-[28px] font-bold leading-[1.15] text-danger sm:text-[34px]">{main.headline}</p>
          <p className="mt-0.5 max-w-[60%] text-[13px] text-ink/80 sm:max-w-none sm:text-[15px]">{main.text}</p>
          <span className="mt-2.5 inline-flex h-[34px] w-fit items-center gap-2 rounded-[6px] bg-navy px-4 sm:mt-3 sm:px-5 text-[14px] font-semibold text-white transition group-hover:bg-blue">
            {main.cta.label}
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </Link>
      <Link href={side.cta.href} className="group relative flex h-[130px] overflow-hidden rounded-[10px] bg-navy sm:h-[156px]">
        <Image src={side.image} alt={side.imageAlt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover object-right transition duration-700 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0a3a73_0%,rgba(10,58,115,.85)_45%,rgba(10,58,115,0)_80%)] sm:hidden" aria-hidden />
        <div className="relative flex flex-col justify-center pl-[clamp(18px,1.9vw,28px)]">
          <p className="font-serif text-[19px] font-bold leading-tight text-white sm:text-[22px]">{side.eyebrow}</p>
          <p className="font-serif text-[21px] font-bold leading-tight text-gold sm:text-[24px]">{side.headline}</p>
          <p className="mt-1 text-[14px] text-white/85">{side.text}</p>
          <span className="mt-2 inline-flex h-[32px] w-fit items-center gap-2 rounded-[6px] bg-gold px-4 sm:mt-3 sm:h-[34px] sm:px-5 text-[14px] font-semibold text-navy transition group-hover:bg-[#ffbe3d]">
            {side.cta.label}
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
      </Link>
    </div>
  );
}
