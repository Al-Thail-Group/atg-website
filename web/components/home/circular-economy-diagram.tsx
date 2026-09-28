"use client";

import { useState } from "react";
import { LIFECYCLE, LIFECYCLE_DESCRIPTIONS } from "@/lib/home";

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

const CARD_TRANSITION =
  "transition-all duration-500 ease-out motion-reduce:transition-opacity motion-reduce:duration-150";

function OrbitHoverCard({
  side,
  active,
  step,
}: {
  side: "left" | "right";
  active: boolean;
  step: string | null;
}) {
  const restOffset = side === "left" ? "translate-x-4" : "-translate-x-4";
  const anchor = side === "left" ? "right-full mr-6" : "left-full ml-6";

  return (
    <div
      className={`absolute top-1/2 hidden w-56 -translate-y-1/2 rounded-card border border-line bg-surface p-5 xl:block ${anchor} ${CARD_TRANSITION} motion-reduce:translate-x-0 ${
        active ? "translate-x-0 opacity-100" : `${restOffset} pointer-events-none opacity-0`
      }`}
    >
      {step && (
        <>
          <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-green">
            {step}
          </p>
          {side === "left" ? (
            <div className="mt-3 h-32 rounded-md bg-surface-2 sm:h-40" aria-hidden />
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {LIFECYCLE_DESCRIPTIONS[step]}
            </p>
          )}
        </>
      )}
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
export function CircularEconomyDiagram({ className = "" }: { className?: string }) {
  const width = 760;
  const height = 580;
  const cx = width / 2;
  const cy = height / 2;
  const r = 195;
  const n = LIFECYCLE.length;
  const iconR = 34;
  const hitR = iconR + 14;
  const labelOffset = iconR + 22;

  const [hoveredStep, setHoveredStep] = useState<string | null>(null);
  const [lastActiveStep, setLastActiveStep] = useState<string | null>(null);

  const activate = (step: string) => {
    setHoveredStep(step);
    setLastActiveStep(step);
  };
  const deactivate = () => setHoveredStep(null);

  const displayStep = hoveredStep ?? lastActiveStep;

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`block h-auto w-full${hoveredStep ? " diagram-paused" : ""}`}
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
        <circle cx={cx} cy={cy} r="52" fill="none" stroke="var(--color-green)" strokeWidth="1.5" />

        <g className="orbit-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {LIFECYCLE.map((step, i) => {
            const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            const words = step.split(" ");
            const isDimmed = hoveredStep !== null && hoveredStep !== step;

            return (
              <g
                key={step}
                className="orbit-counter-spin cursor-pointer transition-opacity duration-500 ease-out"
                style={{ transformOrigin: `${x}px ${y}px`, opacity: isDimmed ? 0.4 : 1 }}
                tabIndex={0}
                onMouseEnter={() => activate(step)}
                onMouseLeave={deactivate}
                onFocus={() => activate(step)}
                onBlur={deactivate}
              >
                <circle cx={x} cy={y} r={hitR} fill="transparent" pointerEvents="all" />
                <image
                  href={STEP_ICONS[step]}
                  x={x - iconR}
                  y={y - iconR}
                  width={iconR * 2}
                  height={iconR * 2}
                />
                <circle cx={x} cy={y} r={iconR} fill="none" stroke="var(--color-green)" strokeWidth="1.5" />
                <text
                  x={x}
                  y={y + labelOffset}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="var(--color-green-700)"
                  style={{ textTransform: "uppercase", letterSpacing: "0.05em" }}
                >
                  {words.length > 1 ? (
                    words.map((w, wi) => (
                      <tspan key={w} x={x} dy={wi === 0 ? 0 : 12}>
                        {w}
                      </tspan>
                    ))
                  ) : (
                    step
                  )}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <OrbitHoverCard side="left" active={hoveredStep !== null} step={displayStep} />
      <OrbitHoverCard side="right" active={hoveredStep !== null} step={displayStep} />
    </div>
  );
}
