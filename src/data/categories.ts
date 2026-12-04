import type { Category, CategorySlug } from "@/types/catalog";

export const categories: Category[] = [
  {
    slug: "gravy-bases-sauces",
    name: "Gravy Bases & Sauces",
    navLabel: "Gravy Bases & Sauces",
    description: "Ready-to-cook gravy bases and sauces for restaurant-style curries at home.",
    image: "/images/categories/gravy-bases.webp",
    imageAlt: "Bowl of rich orange Indian gravy garnished with herbs",
    subcategories: [
      { slug: "gravy-bases", name: "Gravy Bases" },
      { slug: "gravy-sauces", name: "Gravy Sauces" },
    ],
  },
  {
    slug: "marinades",
    name: "Marinades",
    navLabel: "Marinades",
    description: "Marinades for grills, tikkas and biryanis — flavour with less effort.",
    image: "/images/categories/marinades.webp",
    imageAlt: "Tandoori-marinated chicken pieces",
    subcategories: [
      { slug: "grill-tandoori", name: "Grill & Tandoori" },
      { slug: "tikka-achari", name: "Tikka & Achari" },
      { slug: "biryani-marinades", name: "Biryani Marinades" },
    ],
  },
  {
    slug: "veg-pickles",
    name: "Veg Pickles",
    navLabel: "Veg Pickles",
    description: "Traditional vegetable and fruit pickles, from Avakaya to Gongura.",
    image: "/images/categories/veg-pickles.webp",
    imageAlt: "Glass jar of vegetable pickle with dried red chillies",
    subcategories: [
      { slug: "mango-pickles", name: "Mango Pickles" },
      { slug: "fruit-pickles", name: "Fruit Pickles" },
      { slug: "leaf-pickles", name: "Leaf Pickles" },
      { slug: "mixed-pickles", name: "Mixed Pickles" },
    ],
  },
  {
    slug: "non-veg-pickles",
    name: "Non-Veg Pickles",
    navLabel: "Non-Veg Pickles",
    description: "Chicken, mutton, fish and prawn pickles made the traditional way.",
    image: "/images/categories/non-veg-pickles.webp",
    imageAlt: "Bowl of spicy chicken pickle",
    subcategories: [
      { slug: "chicken", name: "Chicken" },
      { slug: "mutton", name: "Mutton" },
      { slug: "fish", name: "Fish" },
      { slug: "prawn-seafood", name: "Prawn & Seafood" },
    ],
  },
  {
    slug: "karam-podi",
    name: "Karam Podi",
    navLabel: "Karam Podi",
    description: "Spice powders to enjoy with rice, idli and dosa.",
    image: "/images/categories/karam-podi.webp",
    imageAlt: "Bowl of coarse red karam podi spice powder",
    subcategories: [
      { slug: "traditional-podi", name: "Traditional Podi Varieties" },
      { slug: "lentil-podi", name: "Lentil-Based Varieties" },
      { slug: "peanut-podi", name: "Peanut-Based Varieties" },
      { slug: "sesame-podi", name: "Sesame-Based Varieties" },
    ],
  },
  {
    slug: "instant-foods-premixes",
    name: "Instant Foods & Premixes",
    navLabel: "Instant Foods & Premixes",
    description: "Quick meals, breakfast mixes, desserts and cooking premixes.",
    image: "/images/categories/instant-foods.webp",
    imageAlt: "Plate of vegetable upma made from an instant premix",
    subcategories: [
      { slug: "instant-rice-meals", name: "Instant Rice Meals" },
      { slug: "breakfast-mixes", name: "Breakfast Mixes" },
      { slug: "pongal", name: "Pongal" },
      { slug: "desserts", name: "Desserts" },
      { slug: "cooking-premixes", name: "Cooking Premixes" },
    ],
  },
  {
    slug: "idli-dosa-batters",
    name: "Idli & Dosa Batters",
    navLabel: "Idli & Dosa Batters",
    description: "Fresh rice, millet and ragi batters for soft idlis and crisp dosas.",
    image: "/images/categories/idli-dosa-batters.webp",
    imageAlt: "Soft idlis and a crisp dosa",
    subcategories: [
      { slug: "rice-batters", name: "Rice Batters" },
      { slug: "millet-batters", name: "Millet Batters" },
      { slug: "ragi-batters", name: "Ragi Batters" },
      { slug: "regional-batters", name: "Regional Batters" },
    ],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export const subcategoryBySlug = (cat: string, sub: string) =>
  categoryBySlug(cat)?.subcategories.find((s) => s.slug === sub);

export const categoryHref = (slug: CategorySlug) => `/shop/${slug}`;
export const subcategoryHref = (cat: CategorySlug, sub: string) => `/shop/${cat}/${sub}`;
