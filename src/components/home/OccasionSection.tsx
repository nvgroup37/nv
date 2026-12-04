import Image from "next/image";
import Link from "next/link";
import { occasions } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OccasionSection() {
  return (
    <section aria-labelledby="occasion-heading" className="pt-12">
      <div className="container-nv">
        <SectionHeading
          id="occasion-heading"
          title="Ready for Every Occasion"
          subtitle="From everyday meals to special celebrations"
          action={{ label: "View All Collections", href: "/shop" }}
        />
        <ul className="grid grid-cols-2 gap-[clamp(10px,1.4vw,22px)] lg:grid-cols-4">
          {occasions.map((o) => (
            <li key={o.id} data-reveal>
              <Link
                href={o.href}
                className="group block overflow-hidden rounded-[var(--radius-card)] bg-white shadow-card ring-1 ring-line/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[1.92/1] overflow-hidden">
                  <Image
                    src={o.image}
                    alt={o.imageAlt}
                    fill
                    sizes="(min-width:1024px) 310px, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="px-3 pb-3 pt-2.5 sm:px-5 sm:pb-4 sm:pt-3.5">
                  <h3 className="text-[14.5px] font-semibold text-navy sm:text-[17px] group-hover:text-blue">{o.title}</h3>
                  <p className="mt-0.5 text-[12.5px] text-blue/80 sm:text-[15px]">{o.subtitle}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
