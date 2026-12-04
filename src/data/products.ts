import type { CategorySlug, Product, ProductBadge, ProductTag, ProductType } from "@/types/catalog";

/* ──────────────────────────────────────────────────────────────────────────
 * NARAYAN-VARCHAS MASTER CATALOGUE — 75 products (names + categories are real)
 *
 * Everything commercial below (price, MRP, pack size, badges, popularity,
 * "new" status) is DEMO data so the storefront can be reviewed. It is flagged
 * `pricingIsDemo` / `isDemoData` and must be replaced with verified values.
 * Stock is never invented: availability stays "unknown".
 * ────────────────────────────────────────────────────────────────────────── */

/** Placeholder photography (cropped from the approved design mock-ups). */
const IMG = {
  gYellow: ["/images/products/gravies/yellow-gravy-base.webp", "Bowl of creamy yellow gravy"],
  gRed: ["/images/products/gravies/red-gravy-base.webp", "Jar of red gravy base"],
  gButter: ["/images/products/gravies/butter-gravy-sauce.webp", "Bowl of butter gravy with a jar of sauce"],
  gOrange: ["/images/categories/gravy-bases.webp", "Bowl of orange curry gravy"],
  gHyd: ["/images/products/hyderabad-gravy-sauce.webp", "Jar of gravy sauce with a bowl of curry"],
  gHome: ["/images/occasions/everyday-cooking.webp", "Home-style curry in a bowl"],
  mJar: ["/images/products/marinades/tandoori-marinade-jar.webp", "Tandoori marinade jar with chicken"],
  mTandoori: ["/images/products/tandoori-marinade.webp", "Marinated tandoori chicken"],
  mPieces: ["/images/categories/marinades.webp", "Marinated chicken pieces"],
  mGrill: ["/images/occasions/special-occasions.webp", "Platter of grilled marinated chicken"],
  mBiryani: ["/images/occasions/traditional-meals.webp", "Biryani rice with spiced topping"],
  pAvakaya: ["/images/products/veg-pickles/avakaya-mango-pickle.webp", "Jar of mango pickle beside a bowl"],
  pMango: ["/images/products/avakaya-mango-pickle.webp", "Mango pickle in a bowl with chillies"],
  pGongura: ["/images/products/veg-pickles/gongura-pickle.webp", "Bowl of dark red gongura pickle"],
  pGongura2: ["/images/products/gongura-pickle.webp", "Bowl of red pickle"],
  pJar: ["/images/categories/veg-pickles.webp", "Glass jar of vegetable pickle"],
  nChicken: ["/images/products/non-veg-pickles/chicken-pickle.webp", "Bowl of spicy chicken pickle"],
  nChicken2: ["/images/products/chicken-pickle.webp", "Plate of chicken pickle pieces"],
  nBowl: ["/images/categories/non-veg-pickles.webp", "Bowl of non-veg pickle"],
  kNalla: ["/images/products/karam-podi/nalla-karam-podi.webp", "Bowl of dark karam podi"],
  kRed: ["/images/categories/karam-podi.webp", "Bowl of red spice podi"],
  kLight: ["/images/quality/quality-spices.webp", "Bowl of light spice powder"],
  iSambar: ["/images/products/instant-foods/millet-sambar-rice.webp", "Bowl of sambar rice"],
  iKesari: ["/images/products/instant-foods/rava-kesari.webp", "Plate of rava kesari"],
  iUpma: ["/images/categories/instant-foods.webp", "Plate of vegetable upma"],
  iPremix: ["/images/products/sambar-premix.webp", "Bowl of sambar"],
  iDosa: ["/images/occasions/quick-healthy.webp", "Dosa and idlis on a banana leaf"],
  bPlain: ["/images/products/batters/plain-rice-dosa-batter.webp", "Bowl of fresh batter"],
  bMillet: ["/images/products/batters/millet-idli-batter.webp", "Bowl of idli batter"],
  bIdli: ["/images/categories/idli-dosa-batters.webp", "Soft idlis with a dosa"],
} as const;
type ImgKey = keyof typeof IMG;

/** Default demo pack size + base price per product type. */
const TYPE_DEMO: Record<ProductType, { pack: string; price: number }> = {
  "gravy-base": { pack: "200 g", price: 249 },
  "gravy-sauce": { pack: "200 g", price: 259 },
  marinade: { pack: "200 g", price: 229 },
  pickle: { pack: "250 g", price: 299 },
  "karam-podi": { pack: "200 g", price: 199 },
  "instant-food": { pack: "250 g", price: 189 },
  batter: { pack: "1 kg", price: 149 },
};

type Row = {
  name: string;
  sub: string;
  type: ProductType;
  img: ImgKey;
  tags?: ProductTag[];
  kw?: string[];
  /** DEMO overrides */
  price?: number;
  mrp?: number;
  pack?: string;
  badge?: ProductBadge;
};

const rows: Record<CategorySlug, Row[]> = {
  "gravy-bases-sauces": [
    { name: "Yellow Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gYellow", price: 249, mrp: 280, badge: "Bestseller", tags: ["mild"] },
    { name: "Red Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gRed", price: 249, mrp: 280, tags: ["spicy"] },
    { name: "White Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gButter", tags: ["mild"], kw: ["cashew", "cream"] },
    { name: "Green Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gOrange", kw: ["palak", "spinach", "herb"] },
    { name: "Multi South Indian Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gHome", tags: ["traditional"], kw: ["south indian", "kurma"] },
    { name: "Korma Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gHyd", tags: ["mild"], kw: ["kurma"] },
    { name: "Malabar Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gOrange", kw: ["kerala", "coconut"] },
    { name: "Salan Gravy Base", sub: "gravy-bases", type: "gravy-base", img: "gYellow", kw: ["mirchi ka salan", "hyderabadi"] },
    { name: "Butter Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gButter", price: 259, mrp: 300, tags: ["mild"], kw: ["butter masala", "makhani"] },
    { name: "Shahi Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gYellow", tags: ["mild"], kw: ["shahi paneer"] },
    { name: "Hyderabad Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gHyd", price: 249, pack: "200 g", badge: "Bestseller", kw: ["hyderabadi"] },
    { name: "Afghani Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gButter", tags: ["mild"] },
    { name: "Kadai Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gRed", tags: ["spicy"], kw: ["karahi"] },
    { name: "Pulusu Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gHome", tags: ["traditional"], kw: ["tamarind", "andhra"] },
    { name: "Onion Tomato Gravy Sauce", sub: "gravy-sauces", type: "gravy-sauce", img: "gRed", kw: ["masala base"] },
  ],
  marinades: [
    { name: "Grilled Marinade", sub: "grill-tandoori", type: "marinade", img: "mGrill", kw: ["bbq", "grill"] },
    { name: "Tandoori Marinade", sub: "grill-tandoori", type: "marinade", img: "mJar", price: 229, mrp: 260, tags: ["spicy"], kw: ["tandoor"] },
    { name: "Thecha Marinade", sub: "grill-tandoori", type: "marinade", img: "mTandoori", tags: ["spicy"], kw: ["green chilli", "maharashtrian"] },
    { name: "Tikka Marinade", sub: "tikka-achari", type: "marinade", img: "mPieces", kw: ["paneer tikka", "chicken tikka"] },
    { name: "Achari Tikka Marinade", sub: "tikka-achari", type: "marinade", img: "mTandoori", tags: ["spicy"], kw: ["achar", "pickle spice"] },
    { name: "Hyderabad Biryani Marinade", sub: "biryani-marinades", type: "marinade", img: "mBiryani", tags: ["traditional"], kw: ["hyderabadi", "dum biryani"] },
    { name: "Zafrani Biryani Marinade", sub: "biryani-marinades", type: "marinade", img: "mBiryani", kw: ["saffron"] },
  ],
  "veg-pickles": [
    { name: "Tomato Pickle", sub: "fruit-pickles", type: "pickle", img: "pJar", kw: ["tomato"] },
    { name: "Gongura Pickle", sub: "leaf-pickles", type: "pickle", img: "pGongura", price: 299, mrp: 340, badge: "Popular", kw: ["sorrel leaves", "andhra"] },
    { name: "Lemon Pickle", sub: "fruit-pickles", type: "pickle", img: "pJar", kw: ["nimbu", "lime"] },
    { name: "Mango Allam Pickle", sub: "mango-pickles", type: "pickle", img: "pMango", kw: ["mango ginger", "allam", "ginger"] },
    { name: "Avakaya Mango Pickle", sub: "mango-pickles", type: "pickle", img: "pAvakaya", price: 299, mrp: 340, badge: "Bestseller", kw: ["avakai", "andhra mango"] },
    { name: "Amla Pickle", sub: "fruit-pickles", type: "pickle", img: "pJar", kw: ["gooseberry", "usirikaya"] },
    { name: "Mix Veg Pickle", sub: "mixed-pickles", type: "pickle", img: "pGongura2", kw: ["mixed vegetable"] },
  ],
  "non-veg-pickles": [
    { name: "Chicken Pickle", sub: "chicken", type: "pickle", img: "nChicken", price: 349, pack: "250 g", kw: ["kodi"] },
    { name: "Natu Kodi Pickle", sub: "chicken", type: "pickle", img: "nChicken2", tags: ["traditional"], kw: ["country chicken", "kodi"] },
    { name: "Chicken Boneless Pickle", sub: "chicken", type: "pickle", img: "nBowl", kw: ["boneless"] },
    { name: "Mutton Boneless Pickle", sub: "mutton", type: "pickle", img: "nChicken2", kw: ["goat", "boneless"] },
    { name: "Bocha / Rohu Fish Pickle", sub: "fish", type: "pickle", img: "nBowl", kw: ["rohu", "bocha", "fish"] },
    { name: "Koramenu Fish Pickle", sub: "fish", type: "pickle", img: "nChicken", kw: ["murrel", "korameenu", "fish"] },
    { name: "Salmon Fish Pickle", sub: "fish", type: "pickle", img: "nBowl", kw: ["fish"] },
    { name: "Pandugappa Fish Pickle", sub: "fish", type: "pickle", img: "nChicken2", kw: ["fish"] },
    { name: "Tuna Fish Pickle", sub: "fish", type: "pickle", img: "nChicken", kw: ["fish"] },
    { name: "Prawn Pickle", sub: "prawn-seafood", type: "pickle", img: "nBowl", kw: ["royyala", "shrimp", "seafood"] },
  ],
  "karam-podi": [
    { name: "Nalla Karam Podi", sub: "traditional-podi", type: "karam-podi", img: "kNalla", price: 199, mrp: 220, tags: ["traditional"], kw: ["nalla karam", "andhra"] },
    { name: "Kandi Podi", sub: "lentil-podi", type: "karam-podi", img: "kLight", tags: ["traditional"], kw: ["toor dal", "lentil", "gunpowder"] },
    { name: "Karivepaku Karam Podi", sub: "traditional-podi", type: "karam-podi", img: "kRed", kw: ["curry leaves", "karivepaku"] },
    { name: "Nuvvula Karam Podi", sub: "sesame-podi", type: "karam-podi", img: "kLight", kw: ["sesame", "til", "nuvvulu"] },
    { name: "Palli Karam Podi", sub: "peanut-podi", type: "karam-podi", img: "kRed", kw: ["peanut", "groundnut", "palli"] },
    { name: "Munaga Aaku Karam Podi", sub: "traditional-podi", type: "karam-podi", img: "kNalla", kw: ["drumstick leaves", "moringa"] },
  ],
  "instant-foods-premixes": [
    { name: "Millet Sambar Rice", sub: "instant-rice-meals", type: "instant-food", img: "iSambar", price: 189, badge: "New", tags: ["millet"], kw: ["sambar"] },
    { name: "Millet Khichidi", sub: "instant-rice-meals", type: "instant-food", img: "iUpma", tags: ["millet", "mild"], kw: ["khichdi"] },
    { name: "Sambar Rice", sub: "instant-rice-meals", type: "instant-food", img: "iSambar", kw: ["sambar", "bisi bele"] },
    { name: "Veg Rice Khichidi", sub: "instant-rice-meals", type: "instant-food", img: "iUpma", tags: ["mild"], kw: ["khichdi", "vegetable"] },
    { name: "Upma", sub: "breakfast-mixes", type: "instant-food", img: "iUpma", tags: ["mild"], kw: ["rava", "breakfast"] },
    { name: "Rice Plain Pongal", sub: "pongal", type: "instant-food", img: "iUpma", tags: ["mild", "traditional"], kw: ["ven pongal", "khara pongal"] },
    { name: "Millet Plain Pongal", sub: "pongal", type: "instant-food", img: "iSambar", tags: ["millet", "mild"], kw: ["pongal"] },
    { name: "Rava Kesari", sub: "desserts", type: "instant-food", img: "iKesari", price: 179, mrp: 200, badge: "Bestseller", tags: ["mild"], kw: ["kesari bath", "sweet", "dessert"] },
    { name: "Semya Payasam", sub: "desserts", type: "instant-food", img: "bPlain", tags: ["mild", "traditional"], kw: ["vermicelli", "kheer", "sweet", "dessert"] },
    { name: "Pesarattu Mix", sub: "breakfast-mixes", type: "instant-food", img: "iDosa", tags: ["traditional"], kw: ["moong dal dosa", "green gram"] },
    { name: "Idiyappam Mix", sub: "breakfast-mixes", type: "instant-food", img: "iUpma", tags: ["mild"], kw: ["string hoppers"] },
    { name: "Ragi Idiyappam Mix", sub: "breakfast-mixes", type: "instant-food", img: "iUpma", tags: ["millet", "mild"], kw: ["finger millet", "ragi"] },
    { name: "Appam Mix", sub: "breakfast-mixes", type: "instant-food", img: "iDosa", tags: ["mild"], kw: ["hoppers", "kerala"] },
    { name: "Millet Appam Mix", sub: "breakfast-mixes", type: "instant-food", img: "iDosa", tags: ["millet", "mild"], kw: ["appam"] },
    { name: "Sambar Premix", sub: "cooking-premixes", type: "instant-food", img: "iPremix", price: 199, pack: "200 g", badge: "New", kw: ["sambar powder"] },
    { name: "Green Gravy Premix", sub: "cooking-premixes", type: "instant-food", img: "gOrange", kw: ["green gravy"] },
  ],
  "idli-dosa-batters": [
    { name: "Plain Rice Dosa Batter", sub: "rice-batters", type: "batter", img: "bPlain", price: 149, kw: ["dosa"] },
    { name: "Red Rice Dosa Batter", sub: "rice-batters", type: "batter", img: "bIdli", kw: ["red rice", "dosa"] },
    { name: "Black Rice Dosa Batter", sub: "rice-batters", type: "batter", img: "bPlain", kw: ["black rice", "dosa"] },
    { name: "Brown Rice Dosa Batter", sub: "rice-batters", type: "batter", img: "bIdli", kw: ["brown rice", "dosa"] },
    { name: "Brown Rice Idli Dosa Batter", sub: "rice-batters", type: "batter", img: "bMillet", kw: ["brown rice", "idli", "dosa"] },
    { name: "Millet Rice Idli Dosa Batter", sub: "millet-batters", type: "batter", img: "bPlain", tags: ["millet"], kw: ["idli", "dosa"] },
    { name: "Millet Dosa Batter", sub: "millet-batters", type: "batter", img: "bIdli", tags: ["millet"], kw: ["dosa"] },
    { name: "Rava Idli Batter", sub: "regional-batters", type: "batter", img: "bMillet", kw: ["semolina", "idli"] },
    { name: "Ragi Idli Batter", sub: "ragi-batters", type: "batter", img: "bMillet", tags: ["millet"], kw: ["finger millet", "idli"] },
    { name: "Thate Idli Batter", sub: "regional-batters", type: "batter", img: "bIdli", tags: ["traditional"], kw: ["karnataka", "plate idli", "idli"] },
    { name: "Millet Thate Idli Batter", sub: "millet-batters", type: "batter", img: "bMillet", tags: ["millet"], kw: ["thatte idli", "idli"] },
    { name: "Chennai Idly Batter", sub: "regional-batters", type: "batter", img: "bIdli", tags: ["traditional"], kw: ["idli", "tamil"] },
    { name: "Kanchipuram Idli Batter", sub: "regional-batters", type: "batter", img: "bPlain", tags: ["traditional", "spicy"], kw: ["kancheepuram", "idli"] },
    { name: "Millet Idli Batter", sub: "millet-batters", type: "batter", img: "bMillet", price: 169, mrp: 190, tags: ["millet"], kw: ["idli"] },
  ],
};

/** DEMO popularity ranking used for "Popularity" sort and the Bestseller tag. */
const POPULARITY = [
  "avakaya-mango-pickle", "yellow-gravy-base", "gongura-pickle", "chicken-pickle", "hyderabad-gravy-sauce",
  "rava-kesari", "tandoori-marinade", "plain-rice-dosa-batter", "nalla-karam-podi", "butter-gravy-sauce",
  "millet-idli-batter", "red-gravy-base",
];
/** DEMO "new arrival" ordering (newest first). */
const NEW_ARRIVALS = ["millet-sambar-rice", "sambar-premix", "millet-appam-mix", "ragi-idiyappam-mix"];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const typeLabel: Record<ProductType, string> = {
  "gravy-base": "Gravy Base",
  "gravy-sauce": "Gravy Sauce",
  marinade: "Marinade",
  pickle: "Pickle",
  "karam-podi": "Karam Podi",
  "instant-food": "Instant Food",
  batter: "Batter",
};
export const productTypeLabel = (t: ProductType) => typeLabel[t];

export const products: Product[] = (Object.keys(rows) as CategorySlug[]).flatMap((category) =>
  rows[category].map((r, i) => {
    const slug = slugify(r.name);
    const demo = TYPE_DEMO[r.type];
    const price = r.price ?? demo.price;
    const tags = new Set<ProductTag>(r.tags ?? []);
    if (category === "veg-pickles" || category === "non-veg-pickles" || category === "karam-podi") tags.add("spicy");
    if (category === "veg-pickles" || category === "non-veg-pickles") tags.add("traditional");
    if (r.type === "gravy-base" || r.type === "gravy-sauce" || r.type === "marinade") tags.add("ready-to-cook");
    if (r.type === "batter") tags.add("fresh");
    if (r.badge === "Bestseller" || POPULARITY.slice(0, 6).includes(slug)) tags.add("bestseller");
    if (NEW_ARRIVALS.includes(slug)) tags.add("new");
    if (r.mrp && r.mrp > price) tags.add("on-offer");
    if (tags.has("spicy") && tags.has("mild")) tags.delete("mild");

    const rank = POPULARITY.indexOf(slug);
    const newIdx = NEW_ARRIVALS.indexOf(slug);
    const [image, alt] = IMG[r.img];
    return {
      id: slug,
      slug,
      name: r.name,
      originalName: r.name,
      category,
      subcategory: r.sub,
      productType: r.type,
      image,
      imageAlt: `${r.name} — ${alt.toLowerCase()} (placeholder photo)`,
      imageIsPlaceholder: true,
      price,
      mrp: r.mrp,
      packSize: r.pack ?? demo.pack,
      pricingIsDemo: true,
      dietary: category === "non-veg-pickles" ? "non-vegetarian" : category === "marinades" || category === "gravy-bases-sauces" ? undefined : "vegetarian",
      tags: [...tags],
      badge: r.badge ?? (r.type === "batter" ? "Fresh" : undefined),
      popularityRank: rank >= 0 ? rank + 1 : undefined,
      arrivalOrder: newIdx >= 0 ? 1000 - newIdx : i,
      availability: "unknown",
      deliveryType: r.type === "batter" ? "refrigerated" : "unknown",
      searchKeywords: r.kw ?? [],
      isDemoData: true,
    } satisfies Product;
  }),
);

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productCount = (category: CategorySlug) => products.filter((p) => p.category === category).length;

export const discountPercent = (p: Pick<Product, "price" | "mrp">) =>
  p.price && p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

/** Homepage "Best Sellers" — order follows the approved Phase 1 design. */
export const bestSellerSlugs = [
  "avakaya-mango-pickle", "gongura-pickle", "chicken-pickle", "hyderabad-gravy-sauce", "tandoori-marinade", "sambar-premix",
];
export const bestSellers = bestSellerSlugs.map((s) => productBySlug(s)!).filter(Boolean);
