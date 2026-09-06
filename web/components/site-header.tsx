"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, BRAND, CTAS } from "@/lib/site";
import { Container } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur">
      {/* utility bar */}
      <div className="border-b border-line bg-surface-2">
        <Container className="flex h-9 items-center justify-end gap-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-mute">
          <span>{BRAND.regions}</span>
          <span aria-hidden>·</span>
          <button type="button" className="hover:text-green">
            العربية
          </button>
        </Container>
      </div>

      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label={BRAND.name}>
          {/* Supplied logo (low-res JPEG — replace with SVG/transparent PNG) */}
          <Image
            src="/atg-logo.jpeg"
            alt="Al Thail Group of Companies"
            width={40}
            height={40}
            className="size-9 rounded object-cover"
            priority
          />
          <span className="text-base font-extrabold uppercase leading-tight tracking-tight text-ink">
            Al Thail
            <span className="ml-1 hidden text-[10px] font-semibold tracking-[0.14em] text-ink-mute sm:inline">
              GROUP OF COMPANIES
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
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

        <div className="flex items-center gap-3">
          <Link
            href={CTAS.quote.href}
            className="hidden rounded-md bg-green px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white hover:bg-green-700 sm:inline-block"
          >
            {CTAS.quote.label}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded border border-line p-2 xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="block h-0.5 w-5 bg-ink" />
            <span className="mt-1 block h-0.5 w-5 bg-ink" />
            <span className="mt-1 block h-0.5 w-5 bg-ink" />
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-line bg-surface xl:hidden">
          <Container className="grid gap-1 py-4">
            {NAV.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded px-2 py-2 text-sm font-bold uppercase tracking-[0.04em] text-ink-soft hover:text-green"
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <div className="ml-3 border-l border-line pl-3">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className="block rounded px-2 py-1.5 text-[13px] font-semibold text-ink-mute hover:text-green"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
