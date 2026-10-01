"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV, BRAND } from "@/lib/site";
import { Container } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur">
      <Container className="flex h-24 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label={BRAND.name}>
          <Image
            src="/atg-logo.png"
            alt="Al Thail Group of Companies"
            width={86}
            height={86}
            className="size-[86px] object-contain"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="text-[24px] font-extrabold uppercase tracking-tight text-ink">
              Al Thail
            </span>
            <span className="text-[20px] font-bold tracking-[0.14em] text-green-bright [-webkit-text-stroke:0.6px_#144a03]">
              Group of Companies
            </span>
          </span>
        </Link>

        <nav className="flex min-w-0 items-center gap-1">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-2 text-[13px] font-bold uppercase tracking-[0.04em] transition-colors ${
                    active ? "text-green" : "text-ink-soft hover:text-green"
                  }`}
                >
                  {item.label}
                  {item.children ? <span aria-hidden>▾</span> : null}
                </Link>
                {item.children ? (
                  <div className="invisible absolute left-0 top-full w-64 rounded-card border border-line bg-surface p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded px-3 py-2 text-[13px] font-semibold text-ink-soft hover:bg-green-soft hover:text-green"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}
