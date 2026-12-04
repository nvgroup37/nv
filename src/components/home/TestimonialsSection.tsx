import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Carousel } from "@/components/ui/Carousel";

const avatarTones = ["bg-gold-soft text-navy", "bg-[#e3edf8] text-navy", "bg-[#fde7e3] text-[#a3382c]", "bg-[#e6f3e3] text-[#2e6b2a]"];
const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="pt-12">
      <div className="container-nv">
        <SectionHeading
          id="testimonials-heading"
          title="What Our Customers Say"
          subtitle="Trusted by families who love authentic taste"
          action={{ label: "View All Reviews", href: "/pages/about-us" }}
        />
        <div data-reveal>
          <Carousel
            label="Customer testimonials"
            itemClassName="basis-[calc((100%-3*18px)/4)] max-xl:basis-[calc((100%-18px)/2)] max-sm:basis-[86%]"
            gapClassName="gap-[18px]"
          >
            {testimonials.items.map((t, i) => (
              <figure key={t.id} className="flex h-full flex-col rounded-[var(--radius-card)] bg-white px-6 pb-6 pt-5 shadow-card ring-1 ring-line/70">
                <div className="flex gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} className="size-[18px] text-gold" fill={k < t.rating ? "#f7b32b" : "none"} strokeWidth={1.5} aria-hidden />
                  ))}
                </div>
                <blockquote className="relative mt-3 flex-1 pl-5 text-[16px] leading-[1.65] text-ink/80">
                  <Quote className="absolute left-0 top-1 size-3 -scale-x-100 text-muted" fill="currentColor" aria-hidden />
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3.5">
                  <span className={`grid size-[56px] place-items-center rounded-full font-serif text-[17px] font-bold ${avatarTones[i % avatarTones.length]}`} aria-hidden>
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block text-[16px] font-semibold text-navy">{t.name}</span>
                    <span className="block text-[13px] text-muted">{t.city}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
