export type CategorySlug =
  | "gravy-bases-sauces"
  | "marinades"
  | "veg-pickles"
  | "non-veg-pickles"
  | "karam-podi"
  | "instant-foods-premixes"
  | "idli-dosa-batters";

export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  navLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  subcategories: Subcategory[];
}

export type ProductType =
  | "gravy-base"
  | "gravy-sauce"
  | "marinade"
  | "pickle"
  | "karam-podi"
  | "instant-food"
  | "batter";

export type ProductTag =
  | "bestseller"
  | "new"
  | "traditional"
  | "spicy"
  | "mild"
  | "millet"
  | "ready-to-cook"
  | "fresh"
  | "on-offer";

export type ProductBadge = "Bestseller" | "Popular" | "New" | "Fresh" | "Limited Offer";

export type Availability = "in-stock" | "out-of-stock" | "unknown";

export interface ProductVariant {
  /** Stable id: `${productSlug}--${packSlug}` */
  id: string;
  packSize: string;
  sku?: string;
  price?: number;
  mrp?: number;
  availability: Availability;
  /** Inventory system reference, when connected. */
  inventoryRef?: string;
  isDemo: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  /** Storefront name (configurable for business approval). */
  name: string;
  /** Name exactly as supplied in the source catalogue. */
  originalName: string;
  category: CategorySlug;
  subcategory: string;
  productType: ProductType;

  image: string;
  imageAlt: string;
  /** True while the photo is a stand-in from the design mock-ups. */
  imageIsPlaceholder: boolean;

  /** Only images genuinely of this product; first = primary. Length 1 → single-image view. */
  gallery: ProductImage[];

  /** Purchasable pack sizes; first = default. Single entry → no selector shown. */
  variants: ProductVariant[];

  /** Commercial data of the DEFAULT variant (used by cards). DEMO until verified. */
  price?: number;
  mrp?: number;
  packSize?: string;
  pricingIsDemo: boolean;

  /** Derived from the product name only (e.g. "Chicken Pickle"); undefined when not evident. */
  dietary?: "vegetarian" | "non-vegetarian";

  tags: ProductTag[];
  badge?: ProductBadge;
  /** Lower = more popular. DEMO ranking for "Popularity" sort. */
  popularityRank?: number;
  /** Higher = newer. DEMO ordering for "Newest" sort. */
  arrivalOrder?: number;

  /** Never fabricated: stays "unknown" until inventory is connected. */
  availability: Availability;
  deliveryType: "standard" | "refrigerated" | "unknown";

  searchKeywords: string[];
  isDemoData: boolean;
}
