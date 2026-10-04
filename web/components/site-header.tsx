"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV, BRAND } from "@/lib/site";
import { Container } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  // Home only: the header floats transparent over the hero photo and turns
  // solid white only once the hero has scrolled out from behind it.
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const hero = document.getElementById("home-hero");
      const headerH = document.querySelector("header")?.offsetHeight ?? 97;
      setScrolled(hero ? hero.getBoundingClientRect().bottom <= headerH : window.scrollY > 8);
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  const overHero = isHome && !scrolled;

  return (
    <header
      className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50`}
    >
      {/* Solid layer fades out over the hero; a soft white scrim keeps the nav readable on the photo. */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 border-b border-line bg-surface/95 backdrop-blur transition-opacity duration-300 ${
          overHero ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-gradient-to-b from-white/45 to-transparent transition-opacity duration-300 ${
          overHero ? "opacity-100" : "opacity-0"
        }`}
      />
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
                {(() => {
                  const cls = `inline-flex items-center gap-1 rounded px-2.5 py-2 text-[13px] font-bold uppercase tracking-[0.04em] transition-colors ${
                    active ? "text-green" : "text-ink-soft hover:text-green"
                  }`;
                  const inner = (
                    <>
                      {item.label}
                      {item.children ? <span aria-hidden>▾</span> : null}
                    </>
                  );
                  return item.menuOnly ? (
                    <button type="button" className={`${cls} cursor-default uppercase`}>
                      {inner}
                    </button>
                  ) : (
                    <Link href={item.href} className={cls}>
                      {inner}
                    </Link>
                  );
                })()}
                {item.children ? (
                  <div className="invisible absolute left-0 top-full w-64 rounded-card border border-line bg-surface p-2 opacity-0 shadow-lg transition-all group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:opacity-100">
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
