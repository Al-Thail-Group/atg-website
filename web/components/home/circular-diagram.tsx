import { CIRCLE_STEPS } from "@/lib/home";

const STEP_ICONS: Record<string, string> = {
  Collect: "/icons/circular-economy/collect.png",
  Sort: "/icons/circular-economy/sort.png",
  Process: "/icons/circular-economy/process.png",
  Manufacture: "/icons/circular-economy/manufacture.png",
  Refine: "/icons/circular-economy/refine.png",
  Supply: "/icons/circular-economy/supply.png",
};

/**
 * Circular-economy diagram for the hero (from the mockup).
 * Pure SVG, no client JS.
 */
export function CircularDiagram({ className = "" }: { className?: string }) {
  const size = 400;
  const c = size / 2;
  const r = 132;
  const n = CIRCLE_STEPS.length;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      role="img"
      aria-label="Circular economy: collect, sort, process, manufacture, refine, supply"
    >
      <circle
        cx={c}
        cy={c}
        r={r}
        fill="none"
        stroke="var(--color-green-line)"
        strokeWidth="1.5"
        strokeDasharray="2 6"
      />
      {/* centre recycle icon — sized to match the outer step icons */}
      <image
        href="/icons/circular-economy/recycle-center.png"
        x={c - 50}
        y={c - 50}
        width="100"
        height="100"
      />
      <circle cx={c} cy={c} r="50" fill="none" stroke="var(--color-green)" strokeWidth="1.5" />

      {CIRCLE_STEPS.map((step, i) => {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
        const x = c + r * Math.cos(angle);
        const y = c + r * Math.sin(angle);
        // every label sits above its icon, like Collect — except Manufacture,
        // whose label stays below (moving it up would crowd the centre icon)
        const isManufacture = step === "Manufacture";
        const lx = x;
        const ly = isManufacture ? y + 30 + 17 : y - 30 - 9;
        return (
          <g key={step}>
            <image
              href={STEP_ICONS[step]}
              x={x - 30}
              y={y - 30}
              width="60"
              height="60"
            />
            <circle cx={x} cy={y} r="30" fill="none" stroke="var(--color-green)" strokeWidth="1.5" />
            <text
              x={lx}
              y={ly + 3}
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="var(--color-green-700)"
              stroke="#fff"
              strokeWidth="3.5"
              strokeLinejoin="round"
              paintOrder="stroke"
              style={{ textTransform: "uppercase", letterSpacing: "0.06em" }}
            >
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
