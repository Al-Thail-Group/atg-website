"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

/** Phones (under 640px wide): no hover preview; it opens on tap and closes on tap. */
export const isPhone = () => typeof window !== "undefined" && matchMedia("(max-width: 639px)").matches;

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
  extras,
  links,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  onClose,
}: {
  hovered: boolean;
  displayKey: string | null;
  images: Partial<Record<string, string>>;
  descriptions?: Partial<Record<string, string>>;
  /** Optional small sub-header + line shown under the description. */
  extras?: Partial<Record<string, { title: string; text: string }>>;
  /** Optional page each key links to; shown as a "Learn more" link in the panel. */
  links?: Partial<Record<string, string>>;
  onPrev?: () => void;
  onNext?: () => void;
  /** Carousel without wrap-around: grey out the arrow at either end. */
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  /** Phones: tapping the backdrop or the close button calls this. */
  onClose?: () => void;
}) {
  // Touch screens: swiping left/right on the open panel moves through the photos.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const from = touchStart.current;
    touchStart.current = null;
    if (!from) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - from.x;
    const dy = t.clientY - from.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0 && onNext && !nextDisabled) onNext();
    else if (dx > 0 && onPrev && !prevDisabled) onPrev();
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`pointer-events-none fixed inset-0 z-30 bg-ink/30 backdrop-blur-xs ${HOVER_TRANSITION} ${
          hovered ? "opacity-100 max-sm:pointer-events-auto" : "opacity-0"
        }`}
      />

      <div
        className={`pointer-events-none fixed top-[calc(6rem+11px)] bottom-3 left-3 right-3 z-40 sm:bottom-[10%] sm:left-[calc(10%+50px)] sm:right-[calc(10%+50px)] flex items-center justify-center ${HOVER_TRANSITION} ${
          hovered ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className={`btn-hover-glow relative h-full w-full touch-pan-y overflow-hidden rounded-card border border-line bg-surface-2 ${HOVER_TRANSITION} ${
            hovered ? "is-active pointer-events-auto" : ""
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
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent p-4 pt-20 sm:p-6 sm:pt-28">
                <span className="block text-lg font-black uppercase tracking-[0.08em] text-white sm:text-2xl [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                  {displayKey}
                </span>
                {descriptions?.[displayKey] ? (
                  <p className="mt-2 max-w-4xl text-[13px] font-semibold leading-snug text-white sm:text-lg sm:font-bold [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                    {descriptions[displayKey]}
                  </p>
                ) : null}
                {extras?.[displayKey] ? (
                  <p className="mt-3 max-w-4xl text-[13px] leading-snug text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)] sm:text-lg">
                    <span className="font-semibold sm:font-bold">{extras[displayKey]!.title}:</span>{" "}
                    <span className="font-semibold text-white sm:font-bold">{extras[displayKey]!.text}</span>
                  </p>
                ) : null}
                {links?.[displayKey] ? (
                  <Link
                    href={links[displayKey]!}
                    tabIndex={hovered ? 0 : -1}
                    className="pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.08em] text-black transition-colors hover:bg-green hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
                  >
                    Learn more <span aria-hidden>→</span>
                  </Link>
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

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-black/40 text-lg leading-none text-white backdrop-blur-sm sm:hidden"
            >
              <span aria-hidden>✕</span>
            </button>
          ) : null}

          {onPrev ? (
            <button
              type="button"
              onClick={onPrev}
              disabled={prevDisabled}
              aria-label="Previous"
              className={`absolute left-2 top-1/2 z-10 hidden size-8 sm:left-3 sm:flex sm:size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black/30 ${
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
              className={`absolute right-2 top-1/2 z-10 hidden size-8 sm:right-3 sm:flex sm:size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black/30 ${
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
