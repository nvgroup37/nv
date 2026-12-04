import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CartView } from "./CartView";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <PageShell title="My Cart">
      <CartView />
    </PageShell>
  );
}
