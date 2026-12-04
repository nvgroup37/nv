"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One batched ScrollTrigger for every [data-reveal] element on the page:
 * a short fade + rise, staggered within each batch. Elements stay visible
 * without JS or with reduced motion (the hiding class is only added here).
 */
export function RevealOnScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      document.documentElement.classList.add("motion-ok");
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(els, { y: 18 });
      const triggers = ScrollTrigger.batch(els, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07, overwrite: true }),
      });
      return () => {
        triggers.forEach((t) => t.kill());
        gsap.set(els, { clearProps: "opacity,transform" });
        document.documentElement.classList.remove("motion-ok");
      };
    });
    return () => mm.revert();
  }, []);

  return null;
}
