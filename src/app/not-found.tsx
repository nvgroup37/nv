import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-nv grid min-h-[50vh] place-items-center py-20 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-deep">404</p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-navy">Page not found</h1>
        <p className="mt-3 text-muted">The page you are looking for doesn&apos;t exist.</p>
        <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-lg bg-gold px-6 font-semibold text-navy">
          Back to home
        </Link>
      </div>
    </div>
  );
}
