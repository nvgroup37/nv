import type { Category, CategorySlug } from "@/types/catalog";

export const categories: Category[] = [
  {
    slug: "gravy-bases-sauces",
    name: "Gravy Bases & Sauces",
    navLabel: "Gravy Bases & Sauces",
    image: "/images/categories/gravy-bases.webp",
    imageAlt: "Bowl of rich orange Indian gravy garnished with herbs",
  },
  {
    slug: "marinades",
    name: "Marinades",
    navLabel: "Marinades",
    image: "/images/categories/marinades.webp",
    imageAlt: "Tandoori-marinated chicken pieces",
  },
  {
    slug: "veg-pickles",
    name: "Veg Pickles",
    navLabel: "Veg Pickles",
    image: "/images/categories/veg-pickles.webp",
    imageAlt: "Glass jar of vegetable pickle with dried red chillies",
  },
  {
    slug: "non-veg-pickles",
    name: "Non-Veg Pickles",
    navLabel: "Non-Veg Pickles",
    image: "/images/categories/non-veg-pickles.webp",
    imageAlt: "Bowl of spicy chicken pickle",
  },
  {
    slug: "karam-podi",
    name: "Karam Podi",
    navLabel: "Karam Podi",
    image: "/images/categories/karam-podi.webp",
    imageAlt: "Bowl of coarse red karam podi spice powder",
  },
  {
    slug: "instant-foods-premixes",
    name: "Instant Foods & Premixes",
    navLabel: "Instant Foods & Premixes",
    image: "/images/categories/instant-foods.webp",
    imageAlt: "Plate of vegetable upma made from an instant premix",
  },
  {
    slug: "idli-dosa-batters",
    name: "Idli & Dosa Batters",
    navLabel: "Idli & Dosa Batters",
    image: "/images/categories/idli-dosa-batters.webp",
    imageAlt: "Soft idlis and a crisp dosa",
  },
];

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug) as Category | undefined;

export const categoryHref = (slug: CategorySlug) => `/category/${slug}`;
