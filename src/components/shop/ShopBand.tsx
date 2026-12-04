import Image from "next/image";
import Link from "next/link";
import { Award, ChevronRight, CookingPot, Sprout } from "lucide-react";

export interface Crumb {
  label: string;
  href: string;
}

const trust = [
  { icon: Sprout, label: ["Authentic", "Ingredients"] },
  { icon: CookingPot, label: ["Traditional", "Recipes"] },
  { icon: Award, label: ["Premium", "Quality"] },
];

/** Breadcrumb + page title band with the decorative spice art from the design. */
export function ShopBand({ title, description, crumbs }: { title: string; description: string; crumbs: Crumb[] }) {
  return (
    <section className="relative overflow-hidden border-b border-line/60 bg-[linear-gradient(180deg,#fcfbf9_0%,#fbf7f0_100%)]">
      <div className="container-shop relative">
        <nav aria-label="Breadcrumb" className="pt-3 text-[12.5px] sm:text-[13.5px]">
          <ol className="flex flex-wrap items-center gap-2 text-muted">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                  {last ? (
                    <span aria-current="page" className="font-semibold text-navy">
                      {c.label}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-blue">
                      {c.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-6 pb-4 pt-1 sm:pb-5">
          <Image
            src="/images/decor/spices-left.webp"
            alt=""
            width={560}
            height={286}
            priority
            className="pointer-events-none -ml-3 hidden h-[92px] w-auto mix-blend-multiply xl:block"
          />
          <div className="min-w-0 flex-1">
            <h1 className="font-serif text-[clamp(28px,3.2vw,46px)] font-bold leading-tight text-navy">{title}</h1>
            <p className="mt-1 text-[14px] text-ink/75 sm:text-[15px]">{description}</p>
          </div>
          <Image
            src="/images/decor/leaves-spices.webp"
            alt=""
            width={460}
            height={330}
            className="pointer-events-none hidden h-[104px] w-auto mix-blend-multiply 2xl:block"
          />
          <ul className="hidden shrink-0 items-center gap-[clamp(16px,2vw,36px)] lg:flex" aria-label="Our promise">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label[0]} className="flex items-center gap-3">
                <span className="grid size-[58px] place-items-center rounded-full bg-gold-soft ring-1 ring-gold/20">
                  <Icon className="size-[28px] text-navy" strokeWidth={1.8} aria-hidden />
                </span>
                <span className="text-[14px] leading-snug text-navy">
                  {label[0]}
                  <br />
                  {label[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
