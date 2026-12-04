"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { CalendarClock, ChefHat, Flame, Info, MapPin, MessageSquareText, ShieldAlert, Snowflake, Utensils } from "lucide-react";
import type { Product } from "@/types/catalog";
import type { ProductDetail } from "@/data/product-details";

const attrIcon = { taste: Flame, pair: Utensils, cuisine: MapPin, shelf: CalendarClock };

function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2.5 rounded-lg bg-gold-soft/60 px-4 py-3 text-[14.5px] leading-relaxed text-ink">
      <Info className="mt-1 size-4 shrink-0 text-gold-deep" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((s) => (
        <li key={s} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
          {s}
        </li>
      ))}
    </ul>
  );
}

export function ProductTabs({ product, detail }: { product: Product; detail: ProductDetail }) {
  const uid = useId();
  const allergenNote =
    detail.allergens.declared?.length || detail.allergens.nameEvident.length ? (
      <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-danger/8 px-4 py-3 text-[14.5px] text-ink" role="note">
        <ShieldAlert className="mt-0.5 size-[18px] shrink-0 text-danger" aria-hidden />
        <span>
          <strong className="text-danger">Allergen information: </strong>
          {detail.allergens.declared?.length
            ? `Contains ${detail.allergens.declared.join(", ")}.`
            : `This product contains ${detail.allergens.nameEvident.join(" and ").toLowerCase()} (as its name indicates). The full allergen declaration will be published from the pack label.`}
        </span>
      </div>
    ) : (
      <p className="mt-5 text-[13.5px] text-muted">
        Allergen declaration will be published from the pack label. If you have a food allergy, please check the pack before use.
      </p>
    );

  const tabs: { id: string; label: string; content: ReactNode }[] = [
    {
      id: "description",
      label: "Description",
      content: (
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(320px,440px)]">
          <div>
            <h2 className="font-serif text-[24px] font-bold text-navy sm:text-[30px]">Product Description</h2>
            <p className="mt-3 text-[15px] leading-[1.75] text-ink/80 sm:text-[16px]">{detail.description}</p>
            {detail.descriptionIsGeneral && (
              <p className="mt-3 text-[12.5px] text-muted">General description — detailed product information will be added from the pack label.</p>
            )}
          </div>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 self-start min-[440px]:grid-cols-2 sm:gap-y-5 rounded-[12px] bg-soft p-5 ring-1 ring-[#e8eff6]">
            {detail.attributes.map((a) => {
              const Icon = attrIcon[a.icon];
              return (
                <div key={a.label} className="flex gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-soft">
                    <Icon className="size-5 text-gold-deep" strokeWidth={1.8} aria-hidden />
                  </span>
                  <div>
                    <dt className="text-[14px] font-semibold text-navy">{a.label}</dt>
                    <dd className="mt-0.5 text-[13.5px] leading-snug text-muted">{a.value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      ),
    },
    {
      id: "ingredients",
      label: "Ingredients",
      content: (
        <div className="max-w-3xl">
          {detail.ingredients?.length ? (
            <p className="text-[15.5px] leading-relaxed text-ink/85">{detail.ingredients.join(", ")}.</p>
          ) : (
            <Pending>The confirmed ingredient list for {product.name} will be published here from the product label.</Pending>
          )}
          {allergenNote}
        </div>
      ),
    },
    {
      id: "nutrition",
      label: "Nutrition Info",
      content: detail.nutrition ? (
        <table className="w-full max-w-xl text-left text-[15px]">
          <caption className="mb-3 text-left text-[14px] text-muted">Per {detail.nutrition.servingSize}</caption>
          <tbody className="divide-y divide-line">
            {(
              [
                ["Energy", detail.nutrition.energyKcal, "kcal"],
                ["Protein", detail.nutrition.proteinG, "g"],
                ["Carbohydrates", detail.nutrition.carbohydratesG, "g"],
                ["Total Fat", detail.nutrition.fatG, "g"],
                ["Saturated Fat", detail.nutrition.saturatedFatG, "g"],
                ["Sugar", detail.nutrition.sugarG, "g"],
                ["Sodium", detail.nutrition.sodiumMg, "mg"],
              ] as const
            )
              .filter(([, v]) => v !== undefined)
              .map(([k, v, u]) => (
                <tr key={k}>
                  <th scope="row" className="py-2.5 font-medium text-ink">{k}</th>
                  <td className="py-2.5 text-right text-ink/80">{v} {u}</td>
                </tr>
              ))}
          </tbody>
        </table>
      ) : (
        <div className="max-w-3xl">
          <Pending>Nutritional information will be published from verified manufacturer / laboratory data. Please refer to the pack label.</Pending>
        </div>
      ),
    },
    {
      id: "storage",
      label: "Storage & Shelf Life",
      content: (
        <div className="max-w-3xl">
          {detail.isRefrigerated && (
            <p className="mb-4 flex items-center gap-2.5 rounded-lg bg-[#e3edf8] px-4 py-3 text-[15px] font-medium text-blue">
              <Snowflake className="size-5" aria-hidden /> Fresh product — keep refrigerated.
            </p>
          )}
          <List items={detail.storage} />
          <p className="mt-4 text-[15px] text-ink/85">
            <strong className="text-navy">Shelf life: </strong>
            {detail.shelfLife ?? "Please refer to the best-before date printed on the pack."}
          </p>
          {detail.storageIsGeneral && <p className="mt-3 text-[12.5px] text-muted">General storage guidance — the instructions on the pack always take priority.</p>}
        </div>
      ),
    },
    {
      id: "use",
      label: "How to Use",
      content: (
        <div className="max-w-3xl">
          <h3 className="mb-3 flex items-center gap-2 text-[17px] font-semibold text-navy">
            <ChefHat className="size-5 text-gold-deep" aria-hidden /> {detail.howToUseTitle}
          </h3>
          <List items={detail.howToUse} />
          <p className="mt-3 text-[12.5px] text-muted">General guidance — follow any instructions printed on the pack.</p>
        </div>
      ),
    },
    {
      id: "delivery",
      label: "Delivery Info",
      content: (
        <div className="max-w-3xl">
          <List
            items={[
              detail.isRefrigerated
                ? "Fresh batters are delivered chilled and only in areas where refrigerated delivery is available."
                : "Shipped in sealed, secure packaging.",
              "Enter your pincode above to check delivery to your area.",
              "Delivery timelines and charges are shown at checkout.",
            ]}
          />
        </div>
      ),
    },
    {
      id: "reviews",
      label: detail.ratings ? `Reviews (${detail.ratings.count})` : "Reviews",
      content: (
        <div className="grid max-w-3xl place-items-start gap-3">
          <MessageSquareText className="size-9 text-gold-deep" strokeWidth={1.6} aria-hidden />
          <h3 className="font-serif text-[24px] font-bold text-navy">No reviews yet</h3>
          <p className="text-[15px] text-muted">
            Reviews will open for verified buyers once ordering goes live. Bought {product.name}? You&apos;ll be able to share your experience here.
          </p>
        </div>
      ),
    },
  ];

  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // "#reviews" link from the rating line opens the Reviews tab.
  useEffect(() => {
    const open = () => {
      if (window.location.hash === "#reviews") setActive(tabs.findIndex((t) => t.id === "reviews"));
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const n = tabs.length;
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <section id="reviews" className="scroll-mt-44 rounded-[14px] bg-white shadow-card ring-1 ring-line/70" aria-label="Product information">
      <div role="tablist" aria-label="Product information" onKeyDown={onKey} className="no-scrollbar flex gap-0.5 overflow-x-auto border-b border-line px-2 sm:gap-1 sm:px-4">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${uid}-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative shrink-0 px-3.5 py-3.5 text-[14.5px] sm:px-5 sm:py-4 sm:text-[15.5px] transition after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-full ${
              i === active ? "font-semibold text-navy after:bg-navy" : "text-ink/70 hover:text-navy"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${uid}-panel-${t.id}`}
          aria-labelledby={`${uid}-tab-${t.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="px-[clamp(16px,2.4vw,36px)] py-6 sm:py-7"
        >
          {t.content}
        </div>
      ))}
    </section>
  );
}
