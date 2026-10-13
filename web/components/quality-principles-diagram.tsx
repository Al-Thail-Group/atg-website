"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * "7 Quality Management Principles under ISO 9001:2015" cycle, drawn in the
 * site's greens. Wide screens: each principle sits in its own outlined segment
 * (number circle, line out to a big arc, arrow into the next segment). The ring
 * is scaled to fit the window; hovering it gives the same green glow as the home pillar cards, and clicking opens it full size, readable, in a lightbox.
 * Narrow screens: the same seven as a numbered list (a ring would not fit).
 */

const PRINCIPLES = [
  { title: "Quality Management and Customer Focus", text: "The ultimate focus of quality management is to meet and exceed customer expectations." },
  { title: "Quality Management and Leadership", text: "Unify the purpose and direction of your workforce and create productive environments." },
  { title: "Quality Management and Engagement of People", text: "Effectively and efficiently managing quality at all levels of your organization." },
  { title: "Process Approach", text: "A quality management system includes a wide array of inter-related processes." },
  { title: "Improvement", text: "Risk-based thinking and quality management aren’t one-off events. Successful organizations focus on continuous improvement." },
  { title: "Evidence Based Decision Making", text: "Basing your decisions on analysis and evaluation of data is the best way to minimize risk." },
  { title: "Relationship Management", text: "Quality management extends beyond internal operations to include how you manage relationships with external partners." },
];

const SIZE = 1000;
const C = SIZE / 2;
const OUTER = 440; // radius of the big outer arcs
const NUM_R = 165; // number circles sit at the bottom-centre of each segment
const NUM_CIRCLE = 24;
const CORNER = 34; // radius of the rounded corners
const BEND = 90; // length of the short level run into each number circle
const TEXT_R = 335;
// Per-segment nudge [dx, dy] keeping the larger text clear of that segment's line.
const TEXT_NUDGE: Record<number, readonly [number, number, number]> = { 2: [-16, -8, 156], 4: [-12, -14, 136] };
const N = PRINCIPLES.length;
const STEP = (Math.PI * 2) / N;
const GAP = 0.07; // radians left between one arrow and the next segment
const MIN_SCALE = 0.55;

// Rounded so server and browser render identical numbers (avoids a hydration mismatch).
const round = (n: number) => Math.round(n * 100) / 100;
const pt = (a: number, r: number) => [round(C + r * Math.cos(a)), round(C + r * Math.sin(a))] as const;
const angle = (i: number) => -Math.PI / 2 + i * STEP;
const color = (i: number) => (i % 2 ? "var(--color-green-bright)" : "var(--color-green)");


/** A point `d` units from (ax, ay) towards (bx, by). */
const toward = (ax: number, ay: number, bx: number, by: number, d: number) => {
  const len = Math.hypot(bx - ax, by - ay) || 1;
  return `${round(ax + ((bx - ax) / len) * d)} ${round(ay + ((by - ay) / len) * d)}`;
};

/** Number circle -> level run -> line out to the arc -> arc, with both corners rounded (a small curve). */
const rounded = (nx: number, ny: number, bx: number, by: number, px: number, py: number, a0: number, x1: number, y1: number) => {
  const r = CORNER;
  const afterArcStart = pt(a0 + r / OUTER, OUTER);
  return (
    `M${nx} ${ny} L${toward(bx, by, nx, ny, r)} Q${bx} ${by} ${toward(bx, by, px, py, r)} ` +
    `L${toward(px, py, bx, by, r)} Q${px} ${py} ${afterArcStart[0]} ${afterArcStart[1]} ` +
    `A${OUTER} ${OUTER} 0 0 1 ${x1} ${y1}`
  );
};

/** The ring at its natural 1000px size; callers scale it. */
function Ring() {
  return (
    <div className="relative rounded-card bg-white" style={{ width: SIZE, height: SIZE }}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" aria-hidden>
        {PRINCIPLES.map((_, i) => {
          const a0 = angle(i) + GAP;
          const a1 = angle(i) + STEP - GAP;
          const [x0, y0] = pt(a0, OUTER);
          const [x1, y1] = pt(a1, OUTER);
          const mid = angle(i) + STEP / 2;
          const [nx0, ny0] = pt(mid, NUM_R);
          // The line bends before the circle and enters it along the segment's own level, like the reference.
          const bx = round(nx0 + Math.sin(mid) * BEND);
          const by = round(ny0 - Math.cos(mid) * BEND);
          // Open arrowhead whose tip is the end of the arc, so the line runs straight into it.
          const tx = -Math.sin(a1);
          const ty = Math.cos(a1);
          const rx = Math.cos(a1);
          const ry = Math.sin(a1);
          const head = `${round(x1 - rx * 20 - tx * 20)},${round(y1 - ry * 20 - ty * 20)} ${x1},${y1} ${round(x1 + rx * 20 - tx * 20)},${round(y1 + ry * 20 - ty * 20)}`;
          return (
            <g key={i} fill="none" stroke={color(i)} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              {/* number circle -> line out to the arc -> arc -> arrow */}
              <path d={rounded(nx0, ny0, bx, by, x0, y0, a0, x1, y1)} />
              <polyline points={head} />
            </g>
          );
        })}
        {PRINCIPLES.map((_, i) => {
          const [x, y] = pt(angle(i) + STEP / 2, NUM_R);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={NUM_CIRCLE} fill="#fff" stroke={color(i)} strokeWidth="4.5" />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="24" fontWeight="800" fill={color(i)}>
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="absolute left-1/2 top-1/2 w-[250px] -translate-x-1/2 -translate-y-1/2 text-center text-[1.6rem] font-extrabold leading-snug text-ink">
        7 Quality Management Principles Under <span className="whitespace-nowrap text-green">ISO 9001:2015</span>
      </p>

      {PRINCIPLES.map((p, i) => {
        const [bx, by] = pt(angle(i) + STEP / 2, TEXT_R);
        const [dx, dy, w] = TEXT_NUDGE[i] ?? [0, 0, 156];
        const x = bx + dx;
        const y = by + dy;
        return (
          <div
            key={p.title}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ left: x, top: y, width: w }}
          >
            <h3 className="text-[1.1rem] font-extrabold leading-snug text-ink">{p.title}</h3>
            <p className="mt-1 text-[0.95rem] leading-snug text-ink">{p.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export function QualityPrinciplesDiagram() {
  // Scale the ring to fit both the window height (header ~96px + a little air) and the width of its column.
  const [scale, setScale] = useState(1);
  const [open, setOpen] = useState(false);
  const figureRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const fit = () => {
      const byHeight = Math.min(1, Math.max(MIN_SCALE, (window.innerHeight - 160) / SIZE));
      const colWidth = figureRef.current?.clientWidth ?? Infinity;
      setScale(Math.min(byHeight, (colWidth - 40) / SIZE));
    };
    fit();
    window.addEventListener("resize", fit);
    const ro = figureRef.current ? new ResizeObserver(fit) : null;
    if (figureRef.current) ro?.observe(figureRef.current);
    return () => {
      window.removeEventListener("resize", fit);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // The close button is the only control in the dialog: keep Tab from leaving it for the page behind.
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      trigger?.focus();
    };
  }, [open]);

  return (
    <figure ref={figureRef} className="mt-16" aria-label="The seven quality management principles under ISO 9001:2015">
      {/* Wide screens: ring, click to enlarge */}
      <div className="hidden lg:block">
        <div
          ref={triggerRef}
          role="button"
          tabIndex={0}
          aria-label="Enlarge the seven quality management principles diagram"
          onClick={() => setOpen(true)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpen(true))}
          className="btn-hover-glow relative mx-auto cursor-pointer rounded-card border border-line bg-surface p-5 outline-none transition-all duration-500 ease-out"
          style={{ width: SIZE * scale + 40, height: SIZE * scale + 40 }}
        >
          <div className="origin-top-left" style={{ width: SIZE, height: SIZE, transform: `scale(${scale})` }}>
            <Ring />
          </div>
        </div>
      </div>

      {open &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Seven quality management principles, enlarged"
          className="fixed inset-0 z-[100] overflow-auto bg-black/75 p-4 sm:p-8"
          onClick={() => setOpen(false)}
        >
          <button
            ref={closeRef}
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="fixed right-5 top-5 z-10 flex size-11 items-center justify-center rounded-full bg-green text-2xl leading-none text-white shadow-lg transition-colors hover:bg-green-bright"
          >
            ✕
          </button>
          <div className="mx-auto w-max" onClick={(e) => e.stopPropagation()}>
            <Ring />
          </div>
        </div>,
        document.body,
      )}

      {/* Narrow screens: numbered list */}
      <div className="lg:sr-only">
        <p className="text-xl font-extrabold leading-snug text-ink">
          7 Quality Management Principles Under <span className="whitespace-nowrap text-green">ISO 9001:2015</span>
        </p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="flex gap-4 rounded-card border border-line bg-surface/80 p-4">
              <span
                aria-hidden
                className="flex size-10 shrink-0 items-center justify-center rounded-full border-[3px] border-green text-lg font-extrabold text-green"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-extrabold leading-snug text-ink">{p.title}</h3>
                <p className="mt-1 text-sm leading-snug text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
