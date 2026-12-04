"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowButton } from "@/components/ui/Carousel";

gsap.registerPlugin(useGSAP);

type Slide = {
  id: string;
  eyebrow: [string, string];
  title: [string, string, string];
  tags: string[];
  cta: { label: string; href: string };
} & (
  | { kind: "photo"; image: string; alt: string }
  | { kind: "collage"; images: { src: string; alt: string }[] }
);

const slides: Slide[] = [
  {
    id: "authentic",
    kind: "photo",
    eyebrow: ["Traditional Recipes", "Premium Ingredients"],
    title: ["Authentic", "Indian Flavours,", "Now at Your Doorstep"],
    tags: ["Pickles", "Gravies", "Marinades", "Premixes", "Fresh Batters"],
    cta: { label: "Shop Now", href: "/shop" },
    image: "/images/hero/hero-pickles.webp",
    alt: "Narayan-Varchas pickle jar with a bowl of red chilli pickle, lemons and spices on a rustic table",
  },
  {
    id: "pickles",
    kind: "collage",
    eyebrow: ["Andhra Style", "Small-Batch Flavour"],
    title: ["Traditional", "Pickles & Karam Podi,", "Made the Old Way"],
    tags: ["Avakaya", "Gongura", "Chicken", "Nalla Karam", "Kandi Podi"],
    cta: { label: "Shop Pickles", href: "/shop/veg-pickles" },
    images: [
      { src: "/images/categories/veg-pickles.webp", alt: "Jar of vegetable pickle" },
      { src: "/images/categories/non-veg-pickles.webp", alt: "Bowl of chicken pickle" },
      { src: "/images/categories/karam-podi.webp", alt: "Bowl of karam podi" },
    ],
  },
  {
    id: "gravies",
    kind: "collage",
    eyebrow: ["Ready to Cook", "Restaurant-Style Taste"],
    title: ["Ready-to-Cook", "Gravy Bases,", "Dinner in Minutes"],
    tags: ["Butter", "Korma", "Hyderabad", "Kadai", "Malabar"],
    cta: { label: "Shop Gravy Bases", href: "/shop/gravy-bases-sauces" },
    images: [
      { src: "/images/occasions/everyday-cooking.webp", alt: "Bowl of curry made with a gravy base" },
      { src: "/images/categories/gravy-bases.webp", alt: "Rich orange gravy" },
      { src: "/images/products/hyderabad-gravy-sauce.webp", alt: "Hyderabad gravy sauce jar and curry" },
    ],
  },
  {
    id: "batters",
    kind: "collage",
    eyebrow: ["Fresh Every Batch", "Millet & Rice Varieties"],
    title: ["Fresh", "Idli & Dosa Batters,", "Soft Every Morning"],
    tags: ["Plain Rice", "Ragi", "Millet", "Rava Idli", "Brown Rice"],
    cta: { label: "Shop Batters", href: "/shop/idli-dosa-batters" },
    images: [
      { src: "/images/occasions/quick-healthy.webp", alt: "Idlis and dosa on a banana leaf" },
      { src: "/images/categories/idli-dosa-batters.webp", alt: "Soft idlis and crisp dosa" },
      { src: "/images/categories/instant-foods.webp", alt: "Plate of upma" },
    ],
  },
];

const INTERVAL = 6500;

function SlideMedia({ slide, eager }: { slide: Slide; eager: boolean }) {
  if (slide.kind === "photo") {
    return (
      <div className="relative h-[230px] shrink-0 overflow-hidden sm:h-[300px] md:h-[360px] lg:absolute lg:inset-0 lg:h-auto">
        <Image
          src={slide.image}
          alt={slide.alt}
          fill
          priority={eager}
          sizes="100vw"
          className="hero-media object-cover object-[78%_40%] lg:object-[70%_40%]"
        />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(255,250,240,.82)_0%,rgba(255,250,240,.55)_32%,rgba(255,250,240,0)_55%)] lg:block" />
      </div>
    );
  }
  const [a, b, c] = slide.images;
  return (
    <div className="relative h-[230px] shrink-0 bg-[radial-gradient(ellipse_at_75%_40%,#fff3dc_0%,#fef9f2_45%,#fdf4e6_100%)] sm:h-[300px] md:h-[360px] lg:absolute lg:inset-0 lg:h-auto">
      <div className="hero-media absolute inset-3 grid grid-cols-[1.35fr_1fr] grid-rows-2 gap-2.5 sm:inset-4 lg:inset-x-auto lg:inset-y-[9%] lg:right-[clamp(40px,7vw,120px)] lg:w-[min(52%,700px)] lg:gap-3.5">
        {[a, b, c].map((img, i) => (
          <div
            key={img.src}
            className={`relative overflow-hidden rounded-xl shadow-lift ring-2 ring-white lg:rounded-2xl lg:ring-4 ${i === 0 ? "row-span-2" : ""}`}
          >
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const reduce = useRef(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((n: number) => setIndex((n + slides.length) % slides.length), []);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reduce.current) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const active = root.current?.querySelector<HTMLElement>(`[data-slide="${index}"]`);
        if (!active) return;
        gsap.fromTo(
          active.querySelectorAll("[data-hero-line]"),
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08 },
        );
        gsap.fromTo(active.querySelector(".hero-media"), { scale: 1.06 }, { scale: 1, duration: 6.5, ease: "power1.out" });
      });
      return () => mm.revert();
    },
    { dependencies: [index], scope: root },
  );

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative h-[580px] overflow-hidden bg-cream sm:h-[650px] md:h-[700px] lg:h-[clamp(420px,33vw,560px)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touchX.current ?? e.changedTouches[0].clientX);
        if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
        setPaused(false);
      }}
    >
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.id}
            data-slide={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={!active}
            inert={!active}
            className={`absolute inset-0 flex flex-col transition-opacity duration-700 ease-out lg:block ${active ? "z-10 opacity-100" : "z-0 opacity-0"}`}
          >
            <SlideMedia slide={s} eager={i === 0} />
            <div className="container-nv relative flex flex-1 flex-col pt-5 lg:h-full lg:justify-center lg:pt-0">
              <div className="max-w-[760px] xl:pl-[clamp(0px,3vw,40px)]">
                <p data-hero-line className="mb-2.5 flex flex-wrap items-center gap-x-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-navy sm:text-[13.5px] lg:mb-3">
                  {s.eyebrow[0]}
                  <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                  {s.eyebrow[1]}
                </p>
                {i === 0 ? (
                  <h1 className="font-serif text-[clamp(30px,4.3vw,64px)] font-bold leading-[1.08] lg:leading-[1.05] tracking-[-0.01em]">
                    <span data-hero-line className="block text-navy">{s.title[0]}</span>
                    <span data-hero-line className="block text-gold-deep">{s.title[1]}</span>
                    <span data-hero-line className="block text-navy">{s.title[2]}</span>
                  </h1>
                ) : (
                  <h2 className="font-serif text-[clamp(30px,4.3vw,64px)] font-bold leading-[1.08] lg:leading-[1.05] tracking-[-0.01em]">
                    <span data-hero-line className="block text-navy">{s.title[0]}</span>
                    <span data-hero-line className="block text-gold-deep">{s.title[1]}</span>
                    <span data-hero-line className="block text-navy">{s.title[2]}</span>
                  </h2>
                )}
                <p data-hero-line className="mt-3 flex flex-wrap items-center gap-x-2.5 text-[14.5px] font-medium text-ink/85 sm:text-[16px] lg:mt-5 lg:gap-x-3 lg:text-[18px]">
                  {s.tags.map((t, j) => (
                    <span key={t} className="flex items-center gap-2.5 lg:gap-3">
                      {j > 0 && <span className="text-ink/40" aria-hidden>|</span>}
                      {t}
                    </span>
                  ))}
                </p>
                <div data-hero-line className="mt-5 lg:mt-7">
                  <Link
                    href={s.cta.href}
                    className="group inline-flex h-12 items-center gap-3 rounded-[10px] bg-gold px-7 text-[16px] lg:h-[56px] lg:px-10 lg:text-[17px] font-semibold text-navy shadow-[0_6px_18px_rgb(247_179_43/0.35)] transition hover:-translate-y-0.5 hover:bg-[#ffbe3d]"
                  >
                    {s.cta.label}
                    <ArrowRight className="size-[18px] transition group-hover:translate-x-1" strokeWidth={2.4} aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <ArrowButton dir="prev" label="Previous slide" onClick={() => go(index - 1)} className="absolute left-[clamp(12px,1.6vw,24px)] top-1/2 z-20 size-[52px] -translate-y-1/2 max-lg:hidden" />
      <ArrowButton dir="next" label="Next slide" onClick={() => go(index + 1)} className="absolute right-[clamp(12px,1.6vw,24px)] top-1/2 z-20 size-[52px] -translate-y-1/2 max-lg:hidden" />

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-1 lg:bottom-5" role="tablist" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show slide ${i + 1}`}
            onClick={() => go(i)}
            className={`grid h-6 place-items-center px-0.5 after:block after:h-2 after:rounded-full after:transition-all ${i === index ? "after:w-7 after:bg-navy" : "after:w-2 after:bg-navy/25 hover:after:bg-navy/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
