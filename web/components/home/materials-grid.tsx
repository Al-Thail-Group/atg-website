"use client";

import { useEffect, useRef, useState } from "react";
import { Container, Eyebrow, Button } from "@/components/ui";
import { CTAS } from "@/lib/site";
import { MATERIALS, MATERIAL_DESCRIPTIONS } from "@/lib/home";
import { HOVER_TRANSITION, HoverPreviewOverlay, isPhone } from "./hover-preview";

// Filled in per material as real photography is supplied — materials
// without an entry here fall back to the "Photo pending" placeholder.
// All (except Lead Scrap, not yet supplied) carry the same baked-in black
// edge vignette as Batteries — see apply-vignette-batch.ps1 in this
// session's scratchpad for the generation script.
const MATERIAL_IMAGES: Partial<Record<string, string>> = {
  "Ferrous Scrap": "/materials/ferrous-scrap.png",
  "Non-Ferrous Scrap": "/materials/non-ferrous-scrap.png",
  "Aluminium Scrap": "/materials/aluminium-scrap.png",
  "Copper Scrap": "/materials/copper-scrap.png",
  "Brass Scrap": "/materials/brass-scrap.png",
  "Lead Scrap": "/materials/lead-scrap.jpg",
  "Zinc Scrap": "/materials/zinc-scrap.png",
  "Stainless Steel": "/materials/stainless-steel.png",
  Cables: "/materials/cables.png",
  Motors: "/materials/motors.png",
  Batteries: "/materials/batteries.png",
  "Electrical Scrap": "/materials/electrical-scrap.png",
  "Industrial Scrap": "/materials/industrial-scrap.png",
  "Demolition Scrap": "/materials/demolition-scrap.png",
  "Other Materials": "/materials/other-materials.png",
};

/**
 * Homepage "Materials We Buy" grid. Cards share the same btn-hover-glow
 * treatment as the Pillars/Products cards.
 *
 * Preview behavior is a carousel, not a per-card switch: hovering (or
 * focusing) the grid opens the shared hover-preview overlay, but which
 * image it opens on is wherever the mouse actually SETTLES, not whichever
 * card it first touched — a fast sweep across several cards keeps
 * re-targeting a pending index (SETTLE_DELAY_MS, reset on every new
 * onMouseEnter) and only commits/opens once the pointer pauses. Once open,
 * further mouse movement across cards does NOT change the shown image —
 * only the left/right arrow buttons (or ArrowLeft/ArrowRight keys) advance
 * `index`, wrapping around at both ends (no dead end). The panel closes
 * only when the mouse leaves the whole grid+overlay wrapper (or focus
 * moves outside it) — see the wrapper's onMouseLeave/onBlur below, which
 * also cancels any still-pending (not yet committed) settle timer. The
 * overlay itself (position, glow, vignette, blur scrim, arrow rendering)
 * lives in ./hover-preview.tsx and is shared with Products We Produce,
 * which still uses the simpler per-card useHoverPreview() hook — this
 * carousel behavior is Materials-only.
 */
const SETTLE_DELAY_MS = 150;

export function MaterialsGrid() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSettleTimer = () => {
    if (settleTimer.current) {
      clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }
  };

  const scheduleOpenAt = (i: number) => {
    if (open || isPhone()) return;
    clearSettleTimer();
    settleTimer.current = setTimeout(() => {
      setIndex(i);
      setOpen(true);
      settleTimer.current = null;
    }, SETTLE_DELAY_MS);
  };
  // Keyboard focus should react immediately — no "settle" delay for a11y.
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
  const prev = () => setIndex((i) => (i - 1 + MATERIALS.length) % MATERIALS.length);
  const next = () => setIndex((i) => (i + 1) % MATERIALS.length);

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    // Phones: the preview only closes from its ✕ button or the backdrop, never because focus moved.
    if (isPhone()) return;
    if (!wrapperRef.current?.contains(e.relatedTarget as Node)) {
      close();
    }
  };

  useEffect(() => clearSettleTimer, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <section id="materials-we-buy" className="scroll-mt-24 border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-8 text-center">
          <Eyebrow size="2xl">Materials We Buy</Eyebrow>
          <p className="mx-auto max-w-2xl text-ink-soft">
            We purchase approved ferrous and non-ferrous scrap from industrial,
            commercial and other approved sources.
          </p>
        </div>

        <div ref={wrapperRef} onMouseLeave={() => !isPhone() && close()} onBlur={handleBlur}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {MATERIALS.map((m, i) => (
              <div
                key={m}
                tabIndex={0}
                onMouseEnter={() => scheduleOpenAt(i)}
                onFocus={() => openAtImmediately(i)}
                onClick={() => openOnTap(i)}
                className={`btn-hover-glow rounded-lg border border-line bg-bg px-4 py-5 text-center text-sm font-semibold text-ink-soft hover:text-green ${HOVER_TRANSITION}`}
              >
                {m}
              </div>
            ))}
          </div>

          <HoverPreviewOverlay
            hovered={open}
            onClose={close}
            displayKey={MATERIALS[index]}
            images={MATERIAL_IMAGES}
            descriptions={MATERIAL_DESCRIPTIONS}
            onPrev={prev}
            onNext={next}
          />
        </div>

        <div className="mt-8 flex justify-center">
          <Button href={CTAS.sell.href}>{CTAS.sell.label}</Button>
        </div>
      </Container>
    </section>
  );
}
