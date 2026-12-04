import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { WishlistView } from "./WishlistView";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <PageShell title="My Wishlist">
      <WishlistView />
    </PageShell>
  );
}
