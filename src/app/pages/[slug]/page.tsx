import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { infoPages } from "@/data/navigation";
import { PageShell, PhaseNotice } from "@/components/layout/PageShell";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(infoPages).map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = infoPages[(await params).slug];
  return p ? { title: p.title, alternates: { canonical: `/pages/${(await params).slug}` } } : {};
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = infoPages[(await params).slug];
  if (!page) notFound();
  return (
    <PageShell title={page.title}>
      <PhaseNotice>
        This page is being prepared and will be published soon. For anything urgent, see our{" "}
        <Link href="/#faq" className="font-semibold text-blue underline">FAQs</Link>.
      </PhaseNotice>
    </PageShell>
  );
}
