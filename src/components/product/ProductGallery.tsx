"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, Expand, Star, X } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Product } from "@/types/catalog";
import { WishlistButton } from "@/components/commerce/ProductCard";

gsap.registerPlugin(useGSAP);

export function ProductGallery({ product }: { product: Product }) {
  const images = product.gallery;
  const many = images.length > 1;
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  const go = useCallback((n: number) => setIndex((n + images.length) % images.length), [images.length]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (lightbox && !d.open) d.showModal();
    if (!lightbox && d.open) d.close();
  }, [lightbox]);

  // Soft cross-fade when the main image changes.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(mainRef.current!.querySelector("img"), { opacity: 0.35, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" });
      });
      return () => mm.revert();
    },
    { dependencies: [index], scope: mainRef },
  );

  const onKey = (e: KeyboardEvent) => {
    if (!many) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const current = images[index];
  const navBtn =
    "absolute top-1/2 z-10 grid size-10 sm:size-11 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-navy shadow-card transition hover:scale-105";

  return (
    <section aria-label={`${product.name} images`} onKeyDown={onKey} className={`flex flex-col-reverse gap-3 sm:grid sm:gap-4 ${many ? "sm:grid-cols-[92px_1fr]" : "sm:grid-cols-1"}`}>
      {many && (
        <ul className="no-scrollbar flex gap-2.5 overflow-x-auto p-1 sm:flex-col sm:gap-3 sm:overflow-visible sm:p-0" aria-label="Choose image">
          {images.map((img, i) => (
            <li key={img.src} className="w-[68px] shrink-0 sm:w-auto">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`View image ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                className={`relative block aspect-square w-full overflow-hidden rounded-[10px] bg-cream transition ${
                  i === index ? "ring-2 ring-blue ring-offset-2" : "ring-1 ring-line hover:ring-blue/40"
                }`}
              >
                <Image src={img.src} alt="" fill sizes="92px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div>
        <div
          ref={mainRef}
          className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-[12px] sm:aspect-[1.02/1] sm:rounded-[14px] bg-cream shadow-card ring-1 ring-line/60"
          onMouseMove={onMove}
          onMouseLeave={() => setZoom(null)}
          onClick={() => setLightbox(true)}
        >
          <div
            data-zoom-layer
            className="absolute inset-0 transition-transform duration-200 ease-out"
            style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              priority={index === 0}
              sizes="(min-width:1280px) 640px, 55vw"
              className="object-cover"
            />
          </div>
          {product.badge && (
            <span className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-md bg-gold px-3 py-1.5 text-[13px] font-semibold text-navy shadow-sm">
              <Star className="size-3.5" fill="currentColor" aria-hidden />
              {product.badge}
            </span>
          )}
          <div className="absolute right-4 top-4 z-10" onClick={(e) => e.stopPropagation()}>
            <WishlistButton product={product} className="size-10 ring-1 ring-line" />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(true);
            }}
            aria-label="Open full-screen image viewer"
            className="absolute bottom-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white/95 text-navy opacity-0 shadow-card transition group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Expand className="size-[18px]" aria-hidden />
          </button>
          {many && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  go(index - 1);
                }}
                className={`${navBtn} left-4`}
              >
                <ChevronLeft className="size-5" strokeWidth={2.4} aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  go(index + 1);
                }}
                className={`${navBtn} right-4`}
              >
                <ChevronRight className="size-5" strokeWidth={2.4} aria-hidden />
              </button>
            </>
          )}
        </div>
        {many && (
          <div className="mt-3 flex justify-center gap-1.5 sm:mt-4" aria-hidden>
            {images.map((img, i) => (
              <span key={img.src} className={`h-[5px] rounded-full transition-all ${i === index ? "w-6 bg-navy" : "w-3 bg-line"}`} />
            ))}
          </div>
        )}
        <p className="mt-2 text-center text-[12px] text-muted">
          <span className="pointer-coarse:hidden">Hover to zoom · click to view full screen</span>
          <span className="hidden pointer-coarse:inline">Tap to view full screen</span>
          {product.imageIsPlaceholder ? " · representative photo" : ""}
        </p>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setLightbox(false)}
        onKeyDown={onKey}
        aria-label={`${product.name} image viewer`}
        className="m-auto h-[min(88dvh,900px)] w-[min(96vw,1100px)] max-w-none overflow-hidden rounded-2xl bg-white p-0 backdrop:bg-navy-deep/70"
        data-lenis-prevent
      >
        {lightbox && (
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <p className="text-[14px] font-semibold text-navy">
                {product.name} <span className="font-normal text-muted">· {index + 1} / {images.length}</span>
              </p>
              <button
                type="button"
                onClick={() => setLightbox(false)}
                aria-label="Close image viewer"
                autoFocus
                className="grid size-10 place-items-center rounded-full text-navy hover:bg-soft"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="relative flex-1 bg-cream">
              <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
              {many && (
                <>
                  <button type="button" aria-label="Previous image" onClick={() => go(index - 1)} className={`${navBtn} left-5`}>
                    <ChevronLeft className="size-5" strokeWidth={2.4} aria-hidden />
                  </button>
                  <button type="button" aria-label="Next image" onClick={() => go(index + 1)} className={`${navBtn} right-5`}>
                    <ChevronRight className="size-5" strokeWidth={2.4} aria-hidden />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
