import type { Product, ProductType } from "@/types/catalog";
import { categoryBySlug } from "./categories";

/* ──────────────────────────────────────────────────────────────────────────
 * PDP content.
 *
 * VERIFIED fields (ingredients, nutrition, allergen declaration, shelf life,
 * ratings) come only from VERIFIED_DETAILS — empty until the business
 * supplies label/lab data. The UI shows honest "pending" states for them.
 *
 * GENERAL guidance (how to use, serving ideas, storage good-practice) is
 * written per product TYPE, never as product-specific facts, and is labelled
 * as general guidance on the page.
 * ────────────────────────────────────────────────────────────────────────── */

export interface NutritionFacts {
  servingSize: string;
  energyKcal?: number;
  proteinG?: number;
  carbohydratesG?: number;
  fatG?: number;
  saturatedFatG?: number;
  sugarG?: number;
  sodiumMg?: number;
}

export interface VerifiedDetail {
  description?: string;
  ingredients?: string[];
  nutrition?: NutritionFacts;
  allergens?: string[];
  shelfLife?: string;
  storage?: string[];
  highlights?: string[];
  ratings?: { average: number; count: number };
}

/** Filled from product labels / lab reports. Intentionally empty. */
export const VERIFIED_DETAILS: Record<string, VerifiedDetail> = {};

type TypeContent = {
  overview: (p: Product, cat: string) => string;
  taste?: (p: Product) => string;
  pairsWith: string;
  howToUseTitle: string;
  howToUse: string[];
  storage: string[];
  benefits: { icon: BenefitIcon; label: string }[];
};

export type BenefitIcon = "leaf" | "recipe" | "shield" | "package" | "snow" | "clock" | "chef";

const taste = (p: Product) => (p.tags.includes("spicy") ? "Spicy" : p.tags.includes("mild") ? "Mild" : "Savoury");

const TYPE: Record<ProductType, TypeContent> = {
  pickle: {
    overview: (p, cat) =>
      `${p.name} from the Narayan-Varchas ${cat.toLowerCase()} range — a traditional-style pickle to bring home-style flavour to everyday meals.`,
    taste: (p) => `${taste(p)} & tangy`,
    pairsWith: "Rice, curd rice, dosa, idli, roti",
    howToUseTitle: "How to serve",
    howToUse: [
      "Always use a clean, dry spoon to take out the pickle.",
      "Serve a small portion alongside hot rice with ghee, curd rice, dosa, idli or roti.",
      "Close the lid tightly after every use.",
    ],
    storage: ["Store in a cool, dry place away from direct sunlight.", "Keep the jar tightly closed and avoid moisture entering the jar."],
    benefits: [
      { icon: "recipe", label: "Traditional Recipe" },
      { icon: "package", label: "Secure Packaging" },
      { icon: "shield", label: "Quality Checked" },
    ],
  },
  "gravy-base": {
    overview: (p) => `${p.name} is a ready-to-cook base that helps you make restaurant-style curries at home with less preparation.`,
    taste: (p) => taste(p),
    pairsWith: "Paneer, vegetables, chicken, eggs",
    howToUseTitle: "How to cook",
    howToUse: [
      "Sauté your vegetables, paneer or meat in a little oil.",
      "Add the gravy base and stir well.",
      "Add water to reach the consistency you like and simmer until cooked through.",
      "Adjust salt to taste and garnish before serving.",
    ],
    storage: ["Store in a cool, dry place before opening.", "After opening, follow the storage instructions printed on the pack."],
    benefits: [
      { icon: "clock", label: "Ready to Cook" },
      { icon: "chef", label: "Restaurant-Style Results" },
      { icon: "package", label: "Secure Packaging" },
    ],
  },
  "gravy-sauce": {
    overview: (p) => `${p.name} is a ready-to-use sauce for quick, flavourful curries and gravies at home.`,
    taste: (p) => taste(p),
    pairsWith: "Paneer, vegetables, chicken, rice, naan",
    howToUseTitle: "How to cook",
    howToUse: [
      "Cook your main ingredient (vegetables, paneer or meat) in a pan.",
      "Add the sauce, mix well and add water as needed.",
      "Simmer until the dish reaches the consistency you like.",
    ],
    storage: ["Store in a cool, dry place before opening.", "After opening, follow the storage instructions printed on the pack."],
    benefits: [
      { icon: "clock", label: "Ready to Cook" },
      { icon: "chef", label: "Restaurant-Style Results" },
      { icon: "package", label: "Secure Packaging" },
    ],
  },
  marinade: {
    overview: (p) => `${p.name} helps you season and marinate quickly for grills, tikkas and biryanis.`,
    taste: (p) => taste(p),
    pairsWith: "Chicken, paneer, fish, mushrooms, vegetables",
    howToUseTitle: "How to marinate",
    howToUse: [
      "Coat your ingredient evenly with the marinade.",
      "Cover and rest in the refrigerator — longer resting gives deeper flavour.",
      "Grill, roast, pan-fry or cook into a biryani as you prefer.",
    ],
    storage: ["Store in a cool, dry place before opening.", "After opening, follow the storage instructions printed on the pack."],
    benefits: [
      { icon: "clock", label: "Quick Preparation" },
      { icon: "chef", label: "Even Flavour" },
      { icon: "package", label: "Secure Packaging" },
    ],
  },
  "karam-podi": {
    overview: (p) => `${p.name} is a traditional spice powder to enjoy with rice, idli and dosa.`,
    taste: (p) => taste(p),
    pairsWith: "Hot rice with ghee, idli, dosa, upma",
    howToUseTitle: "How to serve",
    howToUse: [
      "Mix with hot rice and a spoon of ghee or oil.",
      "Sprinkle over idli or dosa, or mix with oil to make a dip.",
      "Use a clean, dry spoon every time.",
    ],
    storage: ["Store in an airtight container in a cool, dry place.", "Keep away from moisture."],
    benefits: [
      { icon: "recipe", label: "Traditional Recipe" },
      { icon: "package", label: "Secure Packaging" },
      { icon: "shield", label: "Quality Checked" },
    ],
  },
  "instant-food": {
    overview: (p) => `${p.name} is a convenient mix for a quick home-style dish with minimal effort.`,
    taste: (p) => taste(p),
    pairsWith: "Chutney, pickle, curd, karam podi",
    howToUseTitle: "How to prepare",
    howToUse: [
      "Follow the water quantity and cooking time printed on the pack.",
      "Stir well while cooking to avoid lumps.",
      "Serve hot with your favourite accompaniment.",
    ],
    storage: ["Store in a cool, dry place.", "Once opened, transfer to an airtight container."],
    benefits: [
      { icon: "clock", label: "Quick to Prepare" },
      { icon: "package", label: "Secure Packaging" },
      { icon: "shield", label: "Quality Checked" },
    ],
  },
  batter: {
    overview: (p) => `${p.name} is a fresh batter for soft idlis and crisp dosas at home.`,
    taste: () => "Mild",
    pairsWith: "Sambar, chutney, karam podi, pickle",
    howToUseTitle: "How to prepare",
    howToUse: [
      "Keep the batter refrigerated until you are ready to cook.",
      "Gently mix the batter before use; do not over-stir.",
      "For idli, pour into greased moulds and steam. For dosa, spread thin on a hot tawa.",
      "Return unused batter to the refrigerator promptly.",
    ],
    storage: ["Fresh product — keep refrigerated at all times.", "Use before the best-before date printed on the pack."],
    benefits: [
      { icon: "snow", label: "Fresh & Chilled" },
      { icon: "recipe", label: "Traditional Recipe" },
      { icon: "package", label: "Hygienic Packing" },
    ],
  },
};

/** Allergens that are evident from the product NAME alone (not a full declaration). */
function nameEvidentAllergens(p: Product): string[] {
  const n = p.name.toLowerCase();
  const out: string[] = [];
  if (/palli|peanut/.test(n)) out.push("Peanut");
  if (/nuvvula|sesame/.test(n)) out.push("Sesame");
  if (/fish|salmon|tuna|rohu|koramenu|pandugappa/.test(n)) out.push("Fish");
  if (/prawn|shrimp/.test(n)) out.push("Crustacean shellfish");
  return out;
}

export interface ProductDetail {
  description: string;
  descriptionIsGeneral: boolean;
  attributes: { label: string; value: string; icon: "taste" | "pair" | "cuisine" | "shelf" }[];
  benefits: { icon: BenefitIcon; label: string }[];
  howToUseTitle: string;
  howToUse: string[];
  storage: string[];
  storageIsGeneral: boolean;
  shelfLife?: string;
  ingredients?: string[];
  nutrition?: NutritionFacts;
  allergens: { declared?: string[]; nameEvident: string[] };
  ratings?: { average: number; count: number };
  isRefrigerated: boolean;
  faqs: { id: string; q: string; a: string }[];
}

export function getProductDetail(p: Product): ProductDetail {
  const t = TYPE[p.productType];
  const v = VERIFIED_DETAILS[p.slug] ?? {};
  const cat = categoryBySlug(p.category)!;
  const sub = cat.subcategories.find((s) => s.slug === p.subcategory);
  const isRefrigerated = p.deliveryType === "refrigerated";
  const packs = p.variants.map((x) => x.packSize).join(", ");
  const nameAllergens = nameEvidentAllergens(p);

  const faqs: ProductDetail["faqs"] = [
    {
      id: "storage",
      q: "How should this product be stored?",
      a: [...(v.storage ?? t.storage), "Always follow the storage instructions printed on the pack."].join(" "),
    },
    {
      id: "packs",
      q: "What pack sizes are available?",
      a: `Currently listed: ${packs}. Pack sizes and prices will be confirmed before launch.`,
    },
    { id: "use", q: `How do I use ${p.name}?`, a: t.howToUse.join(" ") },
  ];
  if (p.dietary)
    faqs.push({
      id: "veg",
      q: "Is this product suitable for vegetarians?",
      a:
        p.dietary === "vegetarian"
          ? "Yes — this is a vegetarian product. Please check the ingredient list on the pack if you follow a specific diet."
          : "No — this product contains meat, fish or seafood.",
    });
  faqs.push({
    id: "delivery",
    q: "How is this product delivered?",
    a: isRefrigerated
      ? "Fresh batters need chilled delivery, which is only offered in select areas. Check your pincode on this page to see what applies to you."
      : "This product is shipped in sealed, secure packaging. Check your pincode on this page for delivery details.",
  });

  return {
    description: v.description ?? t.overview(p, cat.name),
    descriptionIsGeneral: !v.description,
    attributes: [
      ...(t.taste ? [{ label: "Taste", value: t.taste(p), icon: "taste" as const }] : []),
      { label: "Best Paired With", value: t.pairsWith, icon: "pair" },
      { label: "Category", value: sub ? `${cat.name} · ${sub.name}` : cat.name, icon: "cuisine" },
      { label: "Shelf Life", value: v.shelfLife ?? "As printed on pack", icon: "shelf" },
    ],
    benefits: t.benefits,
    howToUseTitle: t.howToUseTitle,
    howToUse: t.howToUse,
    storage: v.storage ?? t.storage,
    storageIsGeneral: !v.storage,
    shelfLife: v.shelfLife,
    ingredients: v.ingredients,
    nutrition: v.nutrition,
    allergens: { declared: v.allergens, nameEvident: nameAllergens },
    ratings: v.ratings,
    isRefrigerated,
    faqs,
  };
}
