"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Container, Eyebrow, VerifyFlag } from "@/components/ui";
import { PRODUCTS, PRODUCT_DESCRIPTIONS } from "@/lib/home";
import { HOVER_TRANSITION, HoverPreviewOverlay } from "./hover-preview";

// Filled in per product as real photography is supplied — products
// without an entry here fall back to the "Photo pending" placeholder.
const PRODUCT_IMAGES: Partial<Record<string, string>> = {
  "Lead Ingots & Alloys": "/products/lead-ingots.png",
  "Aluminium Ingots & Alloys": "/products/aluminium-ingots.png",
  "Copper Ingots": "/products/copper-ingots.png",
  "Brass Ingots": "/products/brass-ingots.png",
  "Future Steel Products": "/products/future-steel-products.png",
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
    if (open) return;
    clearSettleTimer();
    settleTimer.current = setTimeout(() => {
      setIndex(i);
      setOpen(true);
      settleTimer.current = null;
    }, SETTLE_DELAY_MS);
  };
  const openAtImmediately = (i: number) => {
    if (open) return;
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
        </div>
        <div ref={wrapperRef} onMouseLeave={close} onBlur={handleBlur}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PRODUCTS.map((p, i) => (
              <div
                key={p.title}
                tabIndex={0}
                onMouseEnter={() => scheduleOpenAt(i)}
                onFocus={() => openAtImmediately(i)}
                className={`btn-hover-glow flex flex-col rounded-card border border-line bg-surface p-5 ${HOVER_TRANSITION}`}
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
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-[50%_35%]"
                    />
                  ) : null}
                </div>
                <h3 className="text-sm font-extrabold uppercase leading-snug tracking-tight text-ink">
                  {p.title}
                </h3>
                {p.future ? (
                  <p className="mt-2">
                    <VerifyFlag>Expected 2027</VerifyFlag>
                  </p>
                ) : null}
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
              </div>
            ))}
          </div>

          <HoverPreviewOverlay
            hovered={open}
            displayKey={PRODUCTS[index].title}
            images={PRODUCT_IMAGES}
            descriptions={PRODUCT_DESCRIPTIONS}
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
