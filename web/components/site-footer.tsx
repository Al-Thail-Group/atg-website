import Link from "next/link";
import Image from "next/image";
import PresenceMap from "./home/presence-map-loader";
import { FOOTER, BRAND } from "@/lib/site";
import { Container } from "./ui";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-green-900 text-white/80">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <Image
              src="/atg-logo-white.png"
              alt="Al Thail Group of Companies"
              width={80}
              height={80}
              className="size-18 object-contain"
            />
            <span className="text-base font-extrabold uppercase tracking-tight text-white">
              Al Thail Group
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed ">{FOOTER.brandStatement}</p>
          <h2 className="mt-4 text-base font-extrabold uppercase tracking-[0.1em] text-white">
            {BRAND.tagline}
          </h2>
        </div>

        <FooterCol title="Quick Links" links={FOOTER.quickLinks} />
        <FooterCol title="Our Solutions" links={FOOTER.solutions} />

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-white">
            Contact
          </h3>
          <p className="text-sm font-bold">{FOOTER.contactLine}</p>
          <p className="mt-2 text-sm font-bold">{FOOTER.phone}</p>
          <p className="mt-2 text-sm font-bold">{FOOTER.email}</p>
          <p className="mt-2 text-sm font-bold">{FOOTER.whatsapp}</p>
          <div className="mt-4 flex gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
            <span>LinkedIn</span>
            <span>X</span>
            <span>YouTube</span>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-white">
            Our Presence
          </h3>
          <div className="h-40 overflow-hidden rounded-card border border-white/10">
            <PresenceMap />
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BRAND.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {FOOTER.legal.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-white">
        {title}
      </h3>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
