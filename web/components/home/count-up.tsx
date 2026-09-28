"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { number: null as number | null, suffix: value };
  return { number: parseInt(match[1], 10), suffix: match[2] };
}

/**
 * Renders a stat value (e.g. "20000+") and counts up from 0 to the number
 * once the element scrolls into view. Values with no leading digits (or a
 * user preferring reduced motion) just render as-is, no animation.
 */
export function CountUpValue({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const { number, suffix } = parseValue(value);
  const [display, setDisplay] = useState(() => {
    if (number === null) return value;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return `${number}${suffix}`;
    }
    return `0${suffix}`;
  });
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (number === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        observer.disconnect();

        const duration = 1500;
        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(`${Math.round(number * eased)}${suffix}`);
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [number, suffix]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
