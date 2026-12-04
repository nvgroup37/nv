import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { site } from "@/data/site";
import { NewsletterForm } from "./NewsletterForm";

const socialIcons: Record<string, string> = {
  facebook:
    "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z",
  instagram:
    "M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM20.9 8c-.1-1.4-.4-2.7-1.5-3.7S17 2.9 15.6 2.8C14.2 2.7 9.8 2.7 8.4 2.8 7 2.9 5.7 3.2 4.7 4.3S3.3 6.6 3.2 8c-.1 1.4-.1 5.8 0 7.2.1 1.4.4 2.7 1.5 3.7s2.3 1.4 3.7 1.5c1.4.1 5.8.1 7.2 0 1.4-.1 2.7-.4 3.7-1.5s1.4-2.3 1.5-3.7c.1-1.4.1-5.8 0-7.2z",
  youtube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z",
  whatsapp:
    "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2.1 1.3 2.4 1.4.3.2.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2z",
};

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[16px] font-semibold text-navy">{title}</h2>
      <ul className="mt-2.5 space-y-[3px]">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-[14.5px] leading-[1.6] text-muted transition hover:text-blue">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line/70 bg-[#fcfdfe]">
      <div className="container-nv grid grid-cols-2 gap-x-6 gap-y-9 pb-8 pt-10 md:grid-cols-3 lg:grid-cols-[1.45fr_1fr_0.75fr_0.75fr_1.15fr] lg:gap-10">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Link href="/" aria-label="Narayan-Varchas home" className="inline-block">
            <Image src="/images/brand/logo.webp" alt="Narayan-Varchas" width={640} height={350} className="h-[96px] w-auto" />
          </Link>
          <p className="mt-4 max-w-[320px] text-[15px] leading-[1.75] text-muted">
            Bringing authentic Indian flavours to your home with premium quality pickles, gravies, and fresh batters.
          </p>
          <ul className="mt-5 flex gap-3.5" aria-label="Social media">
            {Object.entries(socialIcons).map(([k, d]) => {
              const url = site.social[k as keyof typeof site.social];
              const label = k[0].toUpperCase() + k.slice(1);
              return (
                <li key={k}>
                  <a
                    href={url || "/pages/contact-us"}
                    {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={url ? label : `${label} (link coming soon)`}
                    className="grid size-[34px] place-items-center rounded-full bg-navy text-white transition hover:-translate-y-0.5 hover:bg-blue"
                  >
                    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
                      <path d={d} />
                    </svg>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <FooterCol title="Shop" links={footerNav.shop} />
        <FooterCol title="Company" links={footerNav.company} />
        <FooterCol title="Help" links={footerNav.help} />
        <div className="col-span-2 md:col-span-3 lg:col-span-1 lg:border-l lg:border-line lg:pl-10">
          <h2 className="text-[15px] font-semibold text-navy">Stay Updated</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            Get exclusive offers and be the first to know when our app launches.
          </p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-line/70">
        <div className="container-nv flex flex-wrap items-center justify-between gap-3 py-4 text-[13px] text-muted">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="size-3.5 text-danger" fill="currentColor" aria-label="love" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
