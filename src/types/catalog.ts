export type CategorySlug =
  | "gravy-bases-sauces"
  | "marinades"
  | "veg-pickles"
  | "non-veg-pickles"
  | "karam-podi"
  | "instant-foods-premixes"
  | "idli-dosa-batters";

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Short label used in compact navigation. */
  navLabel: string;
  image: string;
  imageAlt: string;
}

/**
 * Commercial fields (price, mrp, packSize) are DEMO values until the business
 * supplies verified data. `verified` must stay false until then.
 */
export interface ProductCommercials {
  price: number;
  mrp?: number;
  packSize: string;
  verified: boolean;
}

export type ProductBadge = "Bestseller" | "Popular" | "New" | "Discount";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  image?: string;
  imageAlt?: string;
  commercials?: ProductCommercials;
  badge?: ProductBadge;
}
