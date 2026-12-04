/**
 * Site-wide content. Anything marked `demo: true` or listed under
 * PENDING_VERIFICATION is placeholder copy taken from the approved design and
 * MUST be confirmed by Narayana Food Industry before launch.
 */
export const site = {
  name: "Narayan-Varchas",
  legalName: "Narayana Food Industry",
  tagline: "Authentic Taste For Every Kitchen",
  description:
    "Authentic Indian pickles, gravy bases, marinades, karam podi, instant premixes and fresh idli & dosa batters, made with traditional flavours for every kitchen.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Fill with real profile URLs. Empty entries are not rendered. */
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
  },
};

/** DEMO statistics from the design — not verified company figures. */
export const trustStats = {
  demo: true,
  items: [
    { id: "products", value: 75, suffix: "+", label: "Premium Products", icon: "cart" },
    { id: "customers", value: 10000, suffix: "+", label: "Happy Customers", icon: "users" },
    { id: "cities", value: 5, suffix: "+ Cities", label: "Currently Serving", icon: "pin" },
    { id: "authentic", value: 100, suffix: "%", label: "Authentic & Hygienic", icon: "shield" },
  ],
} as const;

/** Product/process claims shown on the homepage. Pending business approval. */
export const qualityClaims = {
  demo: true,
  items: ["No Artificial Preservatives", "Hygienically Processed", "Traditional Recipes", "Premium Quality Ingredients"],
};

export const qualitySteps = [
  { id: "source", title: "Sourced from Trusted Farmers", icon: "leaf" },
  { id: "recipes", title: "Traditional Recipes", icon: "bowl" },
  { id: "processing", title: "Hygienic Processing", icon: "cog" },
  { id: "packaging", title: "Quality Packaging", icon: "jar" },
  { id: "delivery", title: "Delivered Fresh to You", icon: "truck" },
] as const;

export const whyChoose = {
  demo: true,
  items: [
    { id: "recipes", title: "Authentic Indian Recipes", text: "Traditional taste, modern convenience", icon: "chef" },
    { id: "ingredients", title: "High Quality Ingredients", text: "Sourced from trusted farmers", icon: "sprout" },
    { id: "preservatives", title: "No Artificial Preservatives", text: "Pure and natural goodness", icon: "flask" },
    { id: "hygiene", title: "Hygienic & Safe Processing", text: "Maintained with strict quality standards", icon: "drops" },
  ],
};

/** Delivery options from the design. Timelines are DEMO until operations confirm. */
export const deliveryServices = {
  demo: true,
  items: [
    { id: "standard", title: "Standard Delivery", lines: ["Across major cities", "3-5 days"], icon: "truck" },
    { id: "express", title: "Express Delivery", lines: ["Select locations", "1-2 days"], icon: "zap" },
    { id: "packaging", title: "Safe & Hygienic Packaging", lines: ["Tamper-proof packaging"], icon: "box" },
    { id: "cold", title: "Refrigerated Delivery", lines: ["For fresh batters", "Available in select cities"], icon: "snow" },
  ],
};

export const occasions = [
  {
    id: "everyday",
    title: "Everyday Cooking",
    subtitle: "Gravies & Sauces",
    href: "/category/gravy-bases-sauces",
    image: "/images/occasions/everyday-cooking.webp",
    imageAlt: "Bowl of home-style curry made with a gravy base",
  },
  {
    id: "traditional",
    title: "Traditional Meals",
    subtitle: "Pickles & Karam Podi",
    href: "/category/veg-pickles",
    image: "/images/occasions/traditional-meals.webp",
    imageAlt: "Rice served with pickle and accompaniments",
  },
  {
    id: "quick",
    title: "Quick & Healthy",
    subtitle: "Instant Foods & Premixes",
    href: "/category/instant-foods-premixes",
    image: "/images/occasions/quick-healthy.webp",
    imageAlt: "Idlis and dosa on a banana leaf",
  },
  {
    id: "special",
    title: "Special Occasions",
    subtitle: "Marinades & Non-Veg Pickles",
    href: "/category/marinades",
    image: "/images/occasions/special-occasions.webp",
    imageAlt: "Platter of marinated grilled chicken",
  },
];
