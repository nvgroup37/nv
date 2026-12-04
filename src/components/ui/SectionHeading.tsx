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
    "group inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-cream px-5 text-[13px] font-semibold text-navy shadow-pill ring-1 ring-gold/15 transition hover:-translate-y-0.5 hover:bg-gold-soft";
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
    <div className="mb-5 flex items-end justify-between gap-6" data-reveal>
      <div>
        <h2 id={id} className="font-serif text-[clamp(30px,2.8vw,42px)] font-bold leading-[1.15] tracking-[-0.01em] text-navy">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-[16px] text-muted">{subtitle}</p>}
      </div>
      {action && <PillLink {...action} />}
    </div>
  );
}
