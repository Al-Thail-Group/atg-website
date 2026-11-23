"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV, BRAND } from "@/lib/site";
import { Container } from "./ui";

// These pages get their white background as soon as scrolling starts, not after their first section has passed.
const SCROLL_BG_PATHS = [
  "/",
  "/about/vision-mission",
  "/about/recognitions",
  "/about/leaders-message",
  "/about/head-office",
  "/our-business/industrial-dismantling",
  "/our-business/metal-recycling-manufacturing",
  "/our-business/scrap-trading-processing",
  "/our-commitment/hse",
  "/our-commitment/quality-policy",
  "/our-commitment/code-of-ethics",
  "/media-room/news",
  "/media-room/downloads",
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  // Narrow screens: the menu is open for the path it was opened on, so it closes on navigation.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  // Every page: the header floats transparent over the first section (the hero)
  // and turns solid white once that section has scrolled out from behind it.
  // Non-home pages keep the header in the flow (sticky) and pull <main> up
  // under it, see the [data-hdr] rule in globals.css.
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("home-hero") ?? document.querySelector<HTMLElement>("main > section, main .an-root > section, main .an-fixedbg > section");
      const headerH = document.querySelector("header")?.offsetHeight ?? 96;
      setScrolled(SCROLL_BG_PATHS.includes(pathname) ? window.scrollY > 8 : hero ? hero.getBoundingClientRect().bottom <= headerH : window.scrollY > 8);
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const overHero = !scrolled;
  // Metal recycling page: all header text is white while the header floats over the dark hero photo.
  const light = overHero && pathname === "/our-business/metal-recycling-manufacturing";

  return (
    <header
      data-hdr={isHome ? "fixed" : "sticky"}
      className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50`}
    >
      {/* Solid layer fades out over the hero; a soft white scrim keeps the nav readable on the photo. */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 border-b border-line bg-surface transition-opacity duration-300 ${
          overHero ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-gradient-to-b from-white/30 to-transparent transition-opacity duration-300 ${
          overHero && !light ? "opacity-100" : "opacity-0"
        }`}
      />
      <Container className="flex h-[84px] items-center justify-between gap-4 sm:h-28">
        <Link href="/" className="flex items-center gap-2.5" aria-label={BRAND.name}>
          <span className="relative inline-flex">
            <Image
              src="/atg-logo.png"
              alt="Al Thail Group of Companies"
              width={86}
              height={86}
              className="size-[72px] object-contain sm:size-[104px] md:size-[110px] xl:size-[104px]"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className={`text-[20px] font-extrabold uppercase tracking-tight transition-colors duration-300 sm:text-[28px] md:text-[clamp(34px,3.8vw,42px)] xl:text-[28px] ${light ? "text-white" : "text-ink"}`}>
              Al Thail
            </span>
            <span className={`text-[14px] font-bold tracking-[0.08em] transition-colors duration-300 sm:text-[22px] md:text-[clamp(27px,3vw,33px)] xl:text-[22px] sm:tracking-[0.14em] ${light ? "text-white" : "text-[#1f6a14] [-webkit-text-stroke:0.6px_#144a03] sm:text-green-bright"}`}>
              Group of Companies
            </span>
          </span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuPath(menuOpen ? null : pathname)}
          className={`inline-flex size-11 items-center justify-center rounded-md transition-colors duration-300 md:size-[clamp(3.5rem,6vw,4.5rem)] xl:hidden ${light ? "text-white" : "text-ink"}`}
        >
          <span aria-hidden className="text-2xl leading-none md:text-[clamp(2.25rem,4vw,3rem)]">{menuOpen ? "✕" : "☰"}</span>
        </button>

        <nav className="hidden min-w-0 items-center gap-1 xl:flex">
          {NAV.map((item, i) => {
            // The last dropdowns open to the left so their hidden panels never stick out past the right edge (that caused sideways page scroll).
            const alignRight = i >= NAV.length - 2;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <div key={item.href} className="group relative">
                {(() => {
                  const cls = `inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-2 text-[12.5px] font-extrabold uppercase tracking-[0.03em] transition-colors 2xl:px-2.5 2xl:text-[14.5px] 2xl:tracking-[0.04em] ${
                    active ? (light ? "text-white" : "text-green") : light ? "text-white hover:text-white/80" : "text-black hover:text-green"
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
                  <div className={`invisible absolute ${alignRight ? "right-0" : "left-0"} top-full w-max min-w-64 max-w-[22rem] rounded-card border border-line bg-surface p-2 opacity-0 shadow-lg transition-all group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:opacity-100`}>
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

      {menuOpen ? (
        <nav
          aria-label="Menu"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-var(--hdr-h))] overflow-y-auto border-b border-line bg-surface px-6 py-3 shadow-lg xl:hidden"
        >
          {NAV.map((item) => (
            <div key={item.href} className="border-b border-line/60 py-2 last:border-0">
              {item.menuOnly ? (
                <span className="block px-2 py-2 text-[13px] font-bold uppercase tracking-[0.04em] text-ink-soft">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="block px-2 py-2 text-[13px] font-bold uppercase tracking-[0.04em] text-ink-soft hover:text-green">
                  {item.label}
                </Link>
              )}
              {item.children?.map((c) => (
                <Link key={c.href} href={c.href} className="block px-5 py-2.5 text-[15px] font-semibold text-ink-soft hover:text-green md:text-base">
                  {c.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
