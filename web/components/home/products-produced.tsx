"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui";
import { PRODUCTS, PRODUCT_DESCRIPTIONS, PRODUCT_GLOBAL_SUPPLY } from "@/lib/home";
import { PRODUCT_TO_MATERIAL } from "@/lib/materials";
import { HOVER_TRANSITION, HoverPreviewOverlay, isPhone } from "./hover-preview";

// Filled in per product as real photography is supplied — products
// without an entry here fall back to the "Photo pending" placeholder.
const PRODUCT_IMAGES: Partial<Record<string, string>> = {
  "Lead Ingots & Alloys": "/products/lead-ingots-new.jpg",
  "Aluminium Ingots & Alloys": "/products/aluminium-ingots-stack.jpg",
  "Copper Ingots": "/products/copper-ingots-pallet.jpg",
  "Brass Ingots": "/products/brass-ingots-real.jpg",
  "Zinc Ingots": "/products/zinc-ingots-new.jpg",
  "Steel Billets": "/products/steel-billets.jpg",
};

/**
 * Homepage "Products We Produce" grid. Cards share the same btn-hover-glow
 * treatment as the Pillars/Materials cards. Hovering (or focusing) a card
 * reveals a single preview image via the shared hover-preview overlay (see
 * ./hover-preview.tsx for the panel's positioning/glow/blur behavior).
 */
const SETTLE_DELAY_MS = 150;

export function ProductsProduced() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const last = PRODUCTS.length - 1;

  const clearSettleTimer = () => {
    if (settleTimer.current) {
      clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
  };
  // Opens on wherever the mouse settles, not the first card it sweeps over.
  const scheduleOpenAt = (i: number) => {
    if (open || isPhone()) return;
    clearSettleTimer();
    settleTimer.current = setTimeout(() => {
      setIndex(i);
      setOpen(true);
      settleTimer.current = null;
    }, SETTLE_DELAY_MS);
  };
  const openAtImmediately = (i: number) => {
    if (open || isPhone()) return;
    clearSettleTimer();
    setIndex(i);
    setOpen(true);
  };
  // Phones: no hover; a tap on a card opens the preview.
  const openOnTap = (i: number) => {
    if (!isPhone()) return;
    clearSettleTimer();
    setIndex(i);
    setOpen(true);
  };
  const close = () => {
    clearSettleTimer();
    setOpen(false);
  };
  // No wrap-around: the arrows stop (and disable) at the first/last product.
  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(last, i + 1));

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    // Phones: the preview only closes from its ✕ button or the backdrop, never because focus moved.
    if (isPhone()) return;
    if (!wrapperRef.current?.contains(e.relatedTarget as Node)) close();
  };

  useEffect(() => clearSettleTimer, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setIndex((i) => Math.min(PRODUCTS.length - 1, i + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <section id="products-we-produce" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div className="mb-8 text-center">
          <Eyebrow size="2xl">Products We Produce</Eyebrow>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-soft">
            Recycled copper, lead, aluminium, brass, zinc and iron &amp; steel products made in Oman, supplied to global markets.
          </p>
        </div>
        <div ref={wrapperRef} onMouseLeave={() => !isPhone() && close()} onBlur={handleBlur}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
            {PRODUCTS.map((p, i) => (
              <Link
                key={p.title}
                href={PRODUCT_TO_MATERIAL[p.title] ?? p.href}
                onMouseEnter={() => scheduleOpenAt(i)}
                onFocus={() => openAtImmediately(i)}
                onClick={(e) => {
                  // Phones: the first tap opens the preview (its "Learn more" link goes to the page).
                  if (isPhone()) {
                    e.preventDefault();
                    openOnTap(i);
                  }
                }}
                className={`btn-hover-glow flex flex-col rounded-card border border-line bg-surface p-4 ${HOVER_TRANSITION}`}
              >
                <div
                  className="relative mb-4 h-24 overflow-hidden rounded-md bg-surface-2"
                  aria-hidden
                >
                  {PRODUCT_IMAGES[p.title] ? (
                    <Image
                      src={PRODUCT_IMAGES[p.title]!}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-[50%_35%]"
                    />
                  ) : null}
                </div>
                <h3 className="text-sm font-extrabold uppercase leading-snug tracking-tight text-ink">
                  {p.title}
                </h3>
                <ul className="mt-3 space-y-1 text-xs text-ink-soft">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-1.5">
                      <span className="text-green" aria-hidden>
                        ✓
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>

          <HoverPreviewOverlay
            hovered={open}
            onClose={close}
            displayKey={PRODUCTS[index].title}
            images={PRODUCT_IMAGES}
            descriptions={PRODUCT_DESCRIPTIONS}
            extras={PRODUCT_GLOBAL_SUPPLY}
            links={PRODUCT_TO_MATERIAL}
            onPrev={prev}
            onNext={next}
            prevDisabled={index === 0}
            nextDisabled={index === last}
          />
        </div>
      </Container>
    </section>
  );
}
