import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, PhaseNotice } from "@/components/layout/PageShell";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function AccountPage() {
  return (
    <PageShell title="My Account">
      <PhaseNotice>
        Customer sign-in, order history and saved addresses are coming in the accounts phase. Your cart and wishlist
        are already saved on this device — see your <Link href="/cart" className="font-semibold text-blue underline">cart</Link> or{" "}
        <Link href="/wishlist" className="font-semibold text-blue underline">wishlist</Link>.
      </PhaseNotice>
    </PageShell>
  );
}
