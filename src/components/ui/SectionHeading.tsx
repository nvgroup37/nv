import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  id?: string;
  title: ReactNode;
  subtitle?: string;
  action?: { label: string; href?: string; onClick?: () => void };
}

export function PillLink({ label, href, onClick }: { label: string; href?: string; onClick?: () => void }) {
  const cls =
    "group inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-cream px-3.5 text-[12px] font-semibold sm:h-11 sm:gap-2 sm:px-5 sm:text-[13px] text-navy shadow-pill ring-1 ring-gold/15 transition hover:-translate-y-0.5 hover:bg-gold-soft";
  const inner = (
    <>
      {label}
      <ArrowRight className="size-4 text-gold-deep transition group-hover:translate-x-0.5" aria-hidden />
    </>
  );
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export function SectionHeading({ id, title, subtitle, action }: Props) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3 sm:mb-5 sm:gap-6" data-reveal>
      <div className="min-w-0">
        <h2 id={id} className="font-serif text-[clamp(25px,2.8vw,42px)] font-bold leading-[1.15] tracking-[-0.01em] text-navy">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-[14px] text-muted sm:text-[16px]">{subtitle}</p>}
      </div>
      {action && <PillLink {...action} />}
    </div>
  );
}
