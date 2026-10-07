"use client";

import { useEffect, useRef } from "react";

/**
 * Soft green gradient that follows the mouse across the page background.
 * Mouse/trackpad devices only; skipped for touch and reduced-motion users.
 */
export function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    const paint = () => {
      raf = 0;
      // No glow while the pointer is over a photo or video (anything under it, incl. text on a hero photo).
      const onMedia = document
        .elementsFromPoint(x, y)
        .some((n) => n.tagName === "IMG" || n.tagName === "VIDEO");
      el.style.opacity = onMedia ? "0" : "1";
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} aria-hidden className="mouse-glow" />;
}
