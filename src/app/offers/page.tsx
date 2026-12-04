import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PhaseNotice } from "@/components/layout/PageShell";

export const metadata: Metadata = { title: "Offers", alternates: { canonical: "/offers" } };

export default function OffersPage() {
  return (
    <PageShell title="Offers" intro="Seasonal deals and combo packs.">
      <PhaseNotice>
        No offers are live right now. Check back soon, or{" "}
        <Link href="/products" className="font-semibold text-blue underline">browse all products</Link>.
      </PhaseNotice>
    </PageShell>
  );
}
