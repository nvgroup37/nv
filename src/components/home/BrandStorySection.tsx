import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChefHat, Sprout, FlaskConicalOff, ShieldCheck } from "lucide-react";
import { whyChoose } from "@/data/site";
import { Leaf } from "@/components/ui/Leaf";

const icons = { chef: ChefHat, sprout: Sprout, flask: FlaskConicalOff, drops: ShieldCheck };

export function BrandStorySection() {
  return (
    <section aria-labelledby="story-heading" className="relative pt-12">
      <Leaf className="pointer-events-none absolute -left-5 bottom-6 w-24 rotate-[40deg] opacity-80" tone="#9bbf86" />
      <div className="container-nv grid gap-[clamp(14px,1.4vw,22px)] lg:grid-cols-[1.95fr_1fr]">
        <div data-reveal className="relative grid md:min-h-[490px] overflow-hidden rounded-[14px] bg-story shadow-lift md:grid-cols-[1fr_1.08fr]">
          <div className="relative min-h-[240px] sm:min-h-[300px]">
            <Image
              src="/images/story/brand-story.webp"
              alt="Spread of Indian dishes — biryani, curry, spices and flatbread — on a dark wooden table"
              fill
              sizes="(min-width:1024px) 480px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,transparent_55%,#1d1814_100%)] md:block" />
          </div>
          <div className="relative flex flex-col justify-center px-[clamp(22px,2.4vw,36px)] py-10 text-white">
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold">Our Story</p>
            <h2 id="story-heading" className="mt-2.5 font-serif text-[clamp(28px,2.45vw,36px)] font-bold leading-[1.18]">
              Rooted in Tradition,
              <br />
              Made for Today
            </h2>
            <p className="mt-4 max-w-[400px] text-[15px] leading-[1.7] sm:mt-5 sm:text-[16.5px] text-white/80">
              At Narayan-Varchas, we bring you the authentic taste of Indian kitchens with high-quality ingredients,
              traditional recipes and modern hygiene standards. Our products are crafted with care to make your
              everyday cooking easier and tastier.
            </p>
            <Link
              href="/pages/our-story"
              className="group mt-7 inline-flex h-[48px] w-fit items-center gap-2.5 rounded-[9px] bg-gold px-7 text-[15px] font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-[#ffbe3d]"
            >
              Our Story
              <ArrowRight className="size-[17px] transition group-hover:translate-x-1" strokeWidth={2.4} aria-hidden />
            </Link>
          </div>
        </div>

        <div data-reveal className="rounded-[14px] bg-cream px-[clamp(22px,2.4vw,36px)] py-8 shadow-card ring-1 ring-[#f6ead6]">
          <h2 className="font-serif text-[clamp(26px,2.3vw,34px)] font-bold leading-[1.2] text-navy">
            Why Choose
            <br />
            Narayan-Varchas?
          </h2>
          <ul className="mt-7 space-y-6">
            {whyChoose.items.map((w) => {
              const Icon = icons[w.icon as keyof typeof icons];
              return (
                <li key={w.id} className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 sm:size-[72px] place-items-center rounded-full bg-gold-soft ring-1 ring-gold/25">
                    <Icon className="size-6 text-navy sm:size-[30px]" strokeWidth={1.7} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[17px] font-semibold text-navy">{w.title}</span>
                    <span className="mt-0.5 block text-[14px] text-muted">{w.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
