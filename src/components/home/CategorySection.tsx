import { categories } from "@/data/categories";
import { productCount } from "@/data/products";
import { CategoryCard } from "@/components/commerce/CategoryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Leaf } from "@/components/ui/Leaf";

export function CategorySection() {
  return (
    <section aria-labelledby="category-heading" className="relative pt-10">
      <Leaf className="pointer-events-none absolute -right-6 top-40 w-20 -rotate-[70deg] opacity-80" />
      <div className="container-nv">
        <SectionHeading
          id="category-heading"
          title="Shop by Category"
          subtitle="Explore our complete range of authentic Indian food products"
          action={{ label: "View All Products", href: "/products" }}
        />
        <ul className="grid grid-cols-2 gap-[clamp(10px,1.1vw,16px)] sm:grid-cols-4 xl:grid-cols-7">
          {categories.map((c) => (
            <li key={c.slug} data-reveal>
              <CategoryCard category={c} count={productCount(c.slug)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
