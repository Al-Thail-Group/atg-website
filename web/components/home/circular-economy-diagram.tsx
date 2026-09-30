"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LIFECYCLE, LIFECYCLE_DESCRIPTIONS } from "@/lib/home";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

const STEP_ICONS: Record<string, string> = {
  Source: "/icons/circular-economy/source.png",
  Collect: "/icons/circular-economy/collect.png",
  Inspect: "/icons/circular-economy/inspect.png",
  Sort: "/icons/circular-economy/sort.png",
  Process: "/icons/circular-economy/process.png",
  Recycle: "/icons/circular-economy/recycle.png",
  Refine: "/icons/circular-economy/refine.png",
  Manufacture: "/icons/circular-economy/manufacture.png",
  "Quality control": "/icons/circular-economy/quality-control.png",
  "Industrial supply": "/icons/circular-economy/supply.png",
};

// Real photography per step, filled in as supplied. Steps without an entry
// keep the pale placeholder / plain description card.
const STEP_PHOTOS: Partial<Record<string, string>> = {
  Source: "/circular-economy/source.png",
  Collect: "/circular-economy/collect.png",
  Inspect: "/circular-economy/inspect.png",
  Sort: "/circular-economy/sort.png",
  Process: "/circular-economy/process.png",
  Recycle: "/circular-economy/recycle.png",
  Refine: "/circular-economy/refine.png",
  Manufacture: "/circular-economy/manufacture.png",
  "Quality control": "/circular-economy/quality-control.png",
  "Industrial supply": "/circular-economy/industrial-supply.png",
};

const CARD_TRANSITION =
  "transition-all duration-500 ease-out motion-reduce:transition-opacity motion-reduce:duration-150";

function OrbitHoverCard({
  side,
  active,
  step,
  onPrev,
  onNext,
}: {
  side: "left" | "right";
  active: boolean;
  step: string | null;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  const restOffset = side === "left" ? "translate-x-4" : "-translate-x-4";
  const anchor =
    side === "left" ? "right-full -mr-[90px]" : "left-full -ml-[90px]";

  return (
    <div
      className={`btn-hover-glow ${active ? "is-active" : ""} absolute top-1/2 hidden h-[360px] 2xl:h-[424px] w-[min(28rem,calc((100vw-768px)/2+66px))] -translate-y-1/2 overflow-hidden rounded-card border border-line bg-surface xl:block ${anchor} ${CARD_TRANSITION} motion-reduce:translate-x-0 ${
        active
          ? "translate-x-0 opacity-100"
          : `${restOffset} pointer-events-none opacity-0`
      }`}
    >
      {side === "left" ? (
        <>
          {/* The photo IS the card: full-bleed, no heading or white frame. All photos stay mounted so switching never flashes the previous one. */}
          {Object.entries(STEP_PHOTOS).map(([key, src]) => (
            <Image
              key={key}
              src={src!}
              alt={key}
              fill
              sizes="30vw"
              className={`object-cover ${key === step ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          {/* Steps whose photo is not supplied yet: same full-bleed card, placeholder inside. */}
          {step && !STEP_PHOTOS[step] ? (
            <div className="flex h-full items-center justify-center bg-surface-2">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-mute">
                Photo pending
              </span>
            </div>
          ) : null}
        </>
      ) : (
        <>
          {/* Same photo as the left card, lightly blurred, as the description background. */}
          {Object.entries(STEP_PHOTOS).map(([key, src]) => (
            <Image
              key={key}
              src={src!}
              alt=""
              fill
              sizes="30vw"
              className={`scale-105 object-cover blur-[3px] ${key === step ? "opacity-100" : "opacity-0"}`}
            />
          ))}
          {step && !STEP_PHOTOS[step] ? (
            <div className="absolute inset-0 bg-ink" />
          ) : null}
          <div className="pointer-events-none absolute inset-0 bg-black/45" />
          {step && (
            <div className="relative flex h-full flex-col items-center justify-center p-7 text-center">
              <p className="text-2xl font-black uppercase tracking-[0.08em] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                {step}
              </p>
              <p className="mt-2 text-lg font-bold leading-snug text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                {LIFECYCLE_DESCRIPTIONS[step]}
              </p>
            </div>
          )}
        </>
      )}
      {side === "left" && onPrev && onNext ? (
        <>
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous step"
            className="absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50"
          >
            <ChevronLeftIcon className="size-6" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next step"
            className="absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-colors hover:bg-black/50"
          >
            <ChevronRightIcon className="size-6" />
          </button>
        </>
      ) : null}
    </div>
  );
}

/**
 * 10-step circular-economy diagram for the "Our Circular Economy" section.
 * The 10 nodes continuously orbit the centre recycle icon (CSS animation on
 * an outer <g>); each node counter-rotates at the same rate so its icon and
 * label stay upright instead of spinning. Hovering a node pauses the whole
 * ring and reveals an image/description card pair either side of the
 * diagram (desktop only — xl: and up). Separate from
 * components/home/circular-diagram.tsx (the Hero's static 6-step diagram)
 * — that one stays untouched.
 */
export function CircularEconomyDiagram({
  className = "",
}: {
  className?: string;
}) {
  const width = 760;
  const height = 580;
  const cx = width / 2;
  const cy = height / 2;
  const r = 195;
  const n = LIFECYCLE.length;
  const iconR = 34;
  const hitR = iconR + 14;
  const labelOffset = iconR + 22;

  // The cards stay open while the pointer is anywhere over the diagram or
  // the two cards (so the arrows are reachable). Hovering a node, the arrow
  // buttons and the left/right arrow keys all move the selected step.
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const select = (i: number) => {
    setIndex(i);
    setOpen(true);
  };
  const prev = () => setIndex((i) => (i - 1 + n) % n);
  const next = () => setIndex((i) => (i + 1) % n);
  const close = () => setOpen(false);
  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!wrapperRef.current?.contains(e.relatedTarget as Node)) close();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      // Cards only exist at xl and up; don't hijack the keys below that.
      if (!window.matchMedia("(min-width: 1280px)").matches) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndex((i) => (i - 1 + LIFECYCLE.length) % LIFECYCLE.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setIndex((i) => (i + 1) % LIFECYCLE.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const displayStep = LIFECYCLE[index];

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className}`}
      onMouseLeave={close}
      onBlur={handleBlur}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`block h-auto w-full${open ? " diagram-paused" : ""}`}
        style={{ overflow: "visible" }}
        role="img"
        aria-label={`Circular economy: ${LIFECYCLE.join(", ")}`}
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--color-green-700)"
          strokeWidth="1.5"
          strokeDasharray="2 6"
        />
        <image
          href="/icons/circular-economy/recycle-center.png"
          x={cx - 52}
          y={cy - 52}
          width="104"
          height="104"
        />
        <circle
          cx={cx}
          cy={cy}
          r="52"
          fill="none"
          stroke="var(--color-green)"
          strokeWidth="1.5"
        />

        <g
          className="orbit-spin"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          {LIFECYCLE.map((step, i) => {
            const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            const words = step.split(" ");
            const isDimmed = open && index !== i;

            return (
              <g
                key={step}
                className="orbit-counter-spin cursor-pointer transition-opacity duration-500 ease-out"
                style={{
                  transformOrigin: `${x}px ${y}px`,
                  opacity: isDimmed ? 0.4 : 1,
                }}
                tabIndex={0}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={hitR}
                  fill="transparent"
                  pointerEvents="all"
                />
                <image
                  href={STEP_ICONS[step]}
                  x={x - iconR}
                  y={y - iconR}
                  width={iconR * 2}
                  height={iconR * 2}
                />
                <circle
                  cx={x}
                  cy={y}
                  r={iconR}
                  fill="none"
                  stroke="var(--color-green)"
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={y + labelOffset}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="var(--color-green-700)"
                  style={{
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {words.length > 1
                    ? words.map((w, wi) => (
                        <tspan key={w} x={x} dy={wi === 0 ? 0 : 12}>
                          {w}
                        </tspan>
                      ))
                    : step}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <OrbitHoverCard
        side="left"
        active={open}
        step={displayStep}
        onPrev={prev}
        onNext={next}
      />
      <OrbitHoverCard side="right" active={open} step={displayStep} />
    </div>
  );
}
