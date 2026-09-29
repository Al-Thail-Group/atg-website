"use client";

import Link from "next/link";
import { Container, Eyebrow, VerifyFlag } from "@/components/ui";
import { PRODUCTS } from "@/lib/home";
import { HOVER_TRANSITION, useHoverPreview, HoverPreviewOverlay } from "./hover-preview";

// Filled in per product as real photography is supplied — products
// without an entry here fall back to the "Photo pending" placeholder.
const PRODUCT_IMAGES: Partial<Record<string, string>> = {};

/**
 * Homepage "Products We Produce" grid. Cards share the same btn-hover-glow
 * treatment as the Pillars/Materials cards. Hovering (or focusing) a card
 * reveals a single preview image via the shared hover-preview overlay (see
 * ./hover-preview.tsx for the panel's positioning/glow/blur behavior).
 */
export function ProductsProduced() {
  const { hovered, displayKey, activate, deactivate } = useHoverPreview();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-8 text-center">
          <Eyebrow size="2xl">Products We Produce</Eyebrow>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCTS.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              onMouseEnter={() => activate(p.title)}
              onMouseLeave={deactivate}
              onFocus={() => activate(p.title)}
              onBlur={deactivate}
              className={`btn-hover-glow flex flex-col rounded-card border border-line bg-surface p-5 ${HOVER_TRANSITION}`}
            >
              <div className="mb-4 h-24 rounded-md bg-surface-2" aria-hidden />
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
            </Link>
          ))}
        </div>

        <HoverPreviewOverlay hovered={!!hovered} displayKey={displayKey} images={PRODUCT_IMAGES} />
      </Container>
    </section>
  );
}
