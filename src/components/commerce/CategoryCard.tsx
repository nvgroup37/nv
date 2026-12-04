import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types/catalog";
import { categoryHref } from "@/data/categories";

export function CategoryCard({ category, count }: { category: Category; count: number }) {
  return (
    <Link
      href={categoryHref(category.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-card ring-1 ring-line/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[1/1.02] overflow-hidden bg-cream">
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(min-width:1280px) 180px, (min-width:768px) 25vw, 45vw"
          className="object-cover transition duration-500 group-hover:scale-[1.06]"
        />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-2.5 sm:px-3.5 sm:pb-4 sm:pt-3">
        <h3 className="text-[14.5px] font-semibold leading-snug sm:text-[16px] text-navy group-hover:text-blue">{category.name}</h3>
        <p className="mt-1 text-[13.5px] text-muted">{count} Products</p>
      </div>
    </Link>
  );
}
