import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

export function PageShell({
  title,
  intro,
  crumbs = [],
  children,
}: {
  title: string;
  intro?: ReactNode;
  crumbs?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <div className="container-nv min-h-[50vh] pb-16 pt-5 sm:pt-8">
      <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-blue">
              Home
            </Link>
          </li>
          {crumbs.map((c) => (
            <li key={c.href} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" aria-hidden />
              <Link href={c.href} className="hover:text-blue">
                {c.label}
              </Link>
            </li>
          ))}
          <li className="flex items-center gap-1.5" aria-current="page">
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-ink">{title}</span>
          </li>
        </ol>
      </nav>
      <h1 className="font-serif text-[clamp(30px,3vw,42px)] font-bold text-navy">{title}</h1>
      {intro && <div className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">{intro}</div>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

export function PhaseNotice({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-gold/40 bg-gold-soft/50 px-5 py-4 text-[14px] text-ink">{children}</div>
  );
}
