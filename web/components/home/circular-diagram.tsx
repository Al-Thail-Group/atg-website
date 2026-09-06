import { CIRCLE_STEPS } from "@/lib/home";

/**
 * Circular-economy diagram for the hero (from the mockup).
 * Pure SVG, no client JS.
 */
export function CircularDiagram({ className = "" }: { className?: string }) {
  const size = 360;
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
      {/* centre */}
      <circle cx={c} cy={c} r="46" fill="var(--color-green-soft)" stroke="var(--color-green-line)" />
      <text
        x={c}
        y={c - 4}
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="var(--color-green-700)"
        style={{ letterSpacing: "0.06em" }}
      >
        CIRCULAR
      </text>
      <text
        x={c}
        y={c + 12}
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="var(--color-green-700)"
        style={{ letterSpacing: "0.06em" }}
      >
        ECONOMY
      </text>

      {CIRCLE_STEPS.map((step, i) => {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
        const x = c + r * Math.cos(angle);
        const y = c + r * Math.sin(angle);
        return (
          <g key={step}>
            <circle cx={x} cy={y} r="30" fill="#fff" stroke="var(--color-green)" strokeWidth="1.5" />
            <text
              x={x}
              y={y + 3}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="var(--color-green-900)"
              style={{ textTransform: "uppercase", letterSpacing: "0.04em" }}
            >
              {step}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
