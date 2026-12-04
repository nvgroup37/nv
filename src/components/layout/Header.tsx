"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, MapPin, ShoppingCart, User, Menu } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { mainNav } from "@/data/navigation";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useDeliveryLocation } from "@/hooks/useLocation";
import { openLocationDialog } from "@/components/commerce/LocationDialog";

function AccountMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg p-2 text-[15px] font-semibold text-navy transition hover:bg-soft"
      >
        <User className="size-[25px] lg:size-[26px]" strokeWidth={1.9} aria-hidden />
        <span className="max-md:sr-only">Account</span>
      </button>
      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-56 rounded-xl border border-line bg-white p-2 shadow-lift">
          <p className="px-3 pb-2 pt-1 text-xs text-muted">Sign-in arrives with customer accounts.</p>
          {[
            { href: "/account", label: "Sign in / Register" },
            { href: "/account", label: "My Orders" },
            { href: "/wishlist", label: "My Wishlist" },
            { href: "/cart", label: "My Cart" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-soft hover:text-navy"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function CountBadge({ n, tone = "gold" }: { n: number; tone?: "gold" | "navy" }) {
  if (!n) return null;
  return (
    <span
      className={`absolute -right-2 -top-1.5 grid h-[19px] min-w-[19px] place-items-center rounded-full px-1 text-[10.5px] font-bold leading-none ${
        tone === "gold" ? "bg-gold text-navy" : "bg-navy text-white"
      }`}
    >
      {n > 99 ? "99+" : n}
    </span>
  );
}

export function Header() {
  const { count } = useCart();
  const wishlist = useWishlist();
  const { location } = useDeliveryLocation();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`relative z-40 bg-white transition-shadow lg:sticky lg:top-0 ${scrolled ? "shadow-[0_6px_24px_rgb(16_38_77/0.08)]" : ""}`}>
      <div className="container-shop flex flex-wrap items-center gap-x-[clamp(10px,2.2vw,36px)] gap-y-2 py-2 lg:flex-nowrap lg:py-2.5">
        <Link href="/" aria-label="Narayan-Varchas home" className="order-1 flex shrink-0 items-center gap-4">
          <Image
            src="/images/brand/logo.webp"
            alt="Narayan-Varchas"
            width={640}
            height={350}
            priority
            className={`w-auto transition-[height] duration-300 ${scrolled ? "h-[44px] lg:h-[58px]" : "h-[52px] lg:h-[80px]"}`}
          />
          <span className="hidden text-[13.5px] leading-snug text-navy min-[1360px]:block">
            Authentic Taste
            <br />
            For Every Kitchen
          </span>
        </Link>

        <button
          type="button"
          onClick={openLocationDialog}
          className="order-2 flex h-[48px] w-[240px] shrink-0 items-center gap-2.5 rounded-[9px] border border-line bg-soft/70 px-3.5 text-left transition hover:border-blue/30 hover:bg-white max-lg:hidden"
          aria-label={`Delivery location: ${location.label}. Change location`}
        >
          <MapPin className="size-[18px] shrink-0 text-navy" strokeWidth={2.2} aria-hidden />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[10.5px] text-muted">Deliver to</span>
            <span className="block truncate text-[12.5px] font-medium text-ink">{location.label}</span>
          </span>
          <ChevronDown className="size-4 text-navy" aria-hidden />
        </button>

        {/* On phones/tablets the search drops to its own full-width row. */}
        <div className="order-4 flex w-full basis-full lg:order-3 lg:w-auto lg:flex-1 lg:basis-auto">
          <Suspense fallback={<div className="h-[48px] w-full max-w-[580px] rounded-[9px] bg-soft" />}>
            <SearchBar />
          </Suspense>
        </div>

        <nav aria-label="Account" className="order-3 ml-auto flex shrink-0 items-center gap-[clamp(2px,1.6vw,26px)] lg:order-4">
          <AccountMenu />
          <Link
            href="/wishlist"
            aria-label={`Wishlist, ${wishlist.count} items`}
            className="flex items-center gap-2 rounded-lg p-2 text-[15px] font-semibold text-navy transition hover:bg-soft"
          >
            <span className="relative">
              <Heart className="size-[24px]" strokeWidth={1.9} aria-hidden />
              <CountBadge n={wishlist.count} tone="navy" />
            </span>
            <span className="max-xl:hidden">Wishlist</span>
          </Link>
          <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative rounded-lg p-2 text-navy transition hover:bg-soft">
            <ShoppingCart className="size-[26px] lg:size-[28px]" strokeWidth={1.9} aria-hidden />
            <CountBadge n={count} />
          </Link>
        </nav>

        {/* Phone/tablet delivery bar */}
        <button
          type="button"
          onClick={openLocationDialog}
          className="order-5 -mt-0.5 flex w-full items-center gap-1.5 text-left text-[13px] text-ink lg:hidden"
          aria-label={`Delivery location: ${location.label}. Change location`}
        >
          <MapPin className="size-4 shrink-0 text-navy" strokeWidth={2.2} aria-hidden />
          <span className="truncate">
            Deliver to <strong className="font-semibold text-navy">{location.label}</strong>
          </span>
          <ChevronDown className="size-3.5 shrink-0 text-navy" aria-hidden />
        </button>
      </div>

      <nav aria-label="Product categories" className="border-y border-line/80 bg-[#fafafb]">
        <ul className="container-shop no-scrollbar flex h-[46px] items-center gap-1 overflow-x-auto lg:h-[52px] lg:justify-between lg:gap-2">
          {mainNav.map((item, i) => {
            const active = item.href === "/shop" ? pathname === "/shop" : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex items-center gap-2 rounded-lg px-3 py-[7px] text-[13.5px] font-medium transition lg:py-[9px] lg:text-[14px] ${
                    active ? "bg-gold-soft font-semibold text-navy shadow-[inset_0_0_0_1px_rgb(247_179_43/0.25)]" : "text-navy hover:bg-soft hover:text-blue"
                  }`}
                >
                  {i === 0 && <Menu className="size-[18px]" strokeWidth={2.2} aria-hidden />}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
