import { categories, categoryHref } from "./categories";

export const mainNav = [
  { label: "All Products", href: "/shop" },
  ...categories.map((c) => ({ label: c.navLabel, href: categoryHref(c.slug) })),
  { label: "Offers", href: "/collections/offers" },
];

/** Static info pages. Content arrives in later phases; routes exist now. */
export const infoPages: Record<string, { title: string; group: "Company" | "Help" }> = {
  "about-us": { title: "About Us", group: "Company" },
  "our-story": { title: "Our Story", group: "Company" },
  "quality-process": { title: "Quality Process", group: "Company" },
  blog: { title: "Blog", group: "Company" },
  careers: { title: "Careers", group: "Company" },
  "contact-us": { title: "Contact Us", group: "Company" },
  "shipping-delivery": { title: "Shipping & Delivery", group: "Help" },
  "returns-refunds": { title: "Returns & Refunds", group: "Help" },
  "terms-conditions": { title: "Terms & Conditions", group: "Help" },
  "privacy-policy": { title: "Privacy Policy", group: "Help" },
};

const page = (slug: string) => ({ label: infoPages[slug].title, href: `/pages/${slug}` });

export const footerNav = {
  shop: mainNav,
  company: ["about-us", "our-story", "quality-process", "blog", "careers", "contact-us"].map(page),
  help: [{ label: "FAQs", href: "/#faq" }, ...["shipping-delivery", "returns-refunds", "terms-conditions", "privacy-policy"].map(page)],
};
