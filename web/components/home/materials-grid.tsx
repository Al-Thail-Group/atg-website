"use client";

import Link from "next/link";
import { Container, Eyebrow, Button } from "@/components/ui";
import { CTAS } from "@/lib/site";
import { MATERIALS } from "@/lib/home";
import { HOVER_TRANSITION, useHoverPreview, HoverPreviewOverlay } from "./hover-preview";

// Filled in per material as real photography is supplied — materials
// without an entry here fall back to the "Photo pending" placeholder.
const MATERIAL_IMAGES: Partial<Record<string, string>> = {
  "Ferrous Scrap": "/materials/ferrous-scrap.jpg",
  "Non-Ferrous Scrap": "/materials/non-ferrous-scrap.jpeg",
  "Lead Scrap": "/materials/lead-scrap.jpg",
  Batteries: "/materials/batteries.png",
};

/**
 * Homepage "Materials We Buy" grid. Cards share the same btn-hover-glow
 * treatment as the Pillars/Products cards. Hovering (or focusing) a card
 * reveals a single preview image via the shared hover-preview overlay (see
 * ./hover-preview.tsx for the panel's positioning/glow/blur behavior).
 */
export function MaterialsGrid() {
  const { hovered, displayKey, activate, deactivate } = useHoverPreview();

  return (
    <section className="border-y border-line bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-8 text-center">
          <Eyebrow size="2xl">Materials We Buy</Eyebrow>
          <p className="mx-auto max-w-2xl text-ink-soft">
            We purchase approved ferrous and non-ferrous scrap from industrial,
            commercial and other approved sources.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {MATERIALS.map((m) => (
            <Link
              key={m}
              href="/materials-we-buy"
              onMouseEnter={() => activate(m)}
              onMouseLeave={deactivate}
              onFocus={() => activate(m)}
              onBlur={deactivate}
              className={`btn-hover-glow rounded-lg border border-line bg-bg px-4 py-5 text-center text-sm font-semibold text-ink-soft hover:text-green ${HOVER_TRANSITION}`}
            >
              {m}
            </Link>
          ))}
        </div>

        <HoverPreviewOverlay hovered={!!hovered} displayKey={displayKey} images={MATERIAL_IMAGES} />

        <div className="mt-8 flex justify-center">
          <Button href={CTAS.sell.href}>{CTAS.sell.label}</Button>
        </div>
      </Container>
    </section>
  );
}
