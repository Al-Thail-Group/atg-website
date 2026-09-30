"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

export const HOVER_TRANSITION =
  "transition-all duration-500 ease-out motion-reduce:transition-opacity motion-reduce:duration-150";

/**
 * Shared hover-preview state for grids of cards (Materials We Buy, Products
 * We Produce, ...): tracks the currently-hovered key and remembers the last
 * one so the reveal panel can fade out showing its previous content instead
 * of popping to empty.
 */
export function useHoverPreview() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [lastActive, setLastActive] = useState<string | null>(null);

  const activate = (key: string) => {
    setHovered(key);
    setLastActive(key);
  };
  const deactivate = () => setHovered(null);

  return { hovered, displayKey: hovered ?? lastActive, activate, deactivate };
}

/**
 * The fixed, viewport-centered image reveal used by hover-preview grids.
 * Top is the sticky header's own height (h-24 + 1px border) plus a 10px
 * gap; bottom is a 10% inset; left/right are 10%+50px — framed with the
 * same border-line border as the header, and z-40 (below the header's
 * z-50) so it never overlaps it. Gets the same btn-hover-glow green
 * ring+glow as the Pillars/Products cards, driven by an `.is-active` class
 * (globals.css) rather than real `:hover`, since the panel is
 * pointer-events-none — the cursor stays "behind" it and the underlying
 * card keeps receiving hover/click. A full-viewport bg-ink/30 +
 * backdrop-blur-xs scrim (z-30) fades in behind everything while a card is
 * hovered. `images` entries without a match fall back to a "Photo pending"
 * placeholder. `onPrev`/`onNext`, when given, render white left/right arrow
 * buttons flanking the image (carousel mode) — they get pointer-events-auto
 * (only while `hovered`) so they stay clickable despite the panel itself
 * being pointer-events-none.
 */
export function HoverPreviewOverlay({
  hovered,
  displayKey,
  images,
  descriptions,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
}: {
  hovered: boolean;
  displayKey: string | null;
  images: Partial<Record<string, string>>;
  descriptions?: Partial<Record<string, string>>;
  onPrev?: () => void;
  onNext?: () => void;
  /** Carousel without wrap-around: grey out the arrow at either end. */
  prevDisabled?: boolean;
  nextDisabled?: boolean;
}) {
  return (
    <>
      <div
        className={`pointer-events-none fixed inset-0 z-30 bg-ink/30 backdrop-blur-xs ${HOVER_TRANSITION} ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`pointer-events-none fixed top-[calc(6rem+11px)] bottom-[10%] left-[calc(10%+50px)] right-[calc(10%+50px)] z-40 flex items-center justify-center ${HOVER_TRANSITION} ${
          hovered ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div
          className={`btn-hover-glow relative h-full w-full overflow-hidden rounded-card border border-line bg-surface-2 ${HOVER_TRANSITION} ${
            hovered ? "is-active" : ""
          }`}
        >
          {displayKey && images[displayKey] ? (
            <>
              {/* Every photo is mounted at once and only the active one is
                  visible, so switching never re-fetches: a single <Image>
                  with a changing src keeps showing the previous photo
                  until the new one finishes loading. */}
              {Object.entries(images).map(([key, src]) =>
                src ? (
                  <Image
                    key={key}
                    src={src}
                    alt={key}
                    fill
                    sizes="80vw"
                    className={`object-cover ${
                      key === displayKey ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ) : null,
              )}
              {/* Cinematic vignette: a light dark gradient fading in from
                  all four edges, on top of the image but under the label. */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.35), transparent 22%), " +
                    "linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 22%), " +
                    "linear-gradient(to left, rgba(0,0,0,0.25), transparent 12%), " +
                    "linear-gradient(to right, rgba(0,0,0,0.25), transparent 12%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-6 pt-28">
                <span className="block text-2xl font-black uppercase tracking-[0.08em] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                  {displayKey}
                </span>
                {descriptions?.[displayKey] ? (
                  <p className="mt-2 max-w-4xl text-lg font-bold leading-snug text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                    {descriptions[displayKey]}
                  </p>
                ) : null}
              </div>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2">
              <span className="text-sm font-extrabold uppercase tracking-[0.08em] text-green">
                {displayKey}
              </span>
              <span className="text-xs text-ink-mute">Photo pending</span>
            </div>
          )}

          {onPrev ? (
            <button
              type="button"
              onClick={onPrev}
              disabled={prevDisabled}
              aria-label="Previous"
              className={`absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black/30 ${
                hovered ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <ChevronLeftIcon className="size-6" />
            </button>
          ) : null}

          {onNext ? (
            <button
              type="button"
              onClick={onNext}
              disabled={nextDisabled}
              aria-label="Next"
              className={`absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black/30 ${
                hovered ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <ChevronRightIcon className="size-6" />
            </button>
          ) : null}
        </div>
      </div>
    </>
  );
}
