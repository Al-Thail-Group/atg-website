"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Auto-writing text: once the block is on screen the heading and paragraphs
 * write themselves out, left to right, one after another (no scroll driving,
 * no pin). The untyped remainder stays in the layout (hidden) so wrapping
 * never changes. Reduced motion shows everything at once; a screen-reader
 * copy of the full text is always present.
 */
const CHARS_PER_SECOND = 130;

function Typed({
  text,
  shown,
  as: Tag,
  className,
  id,
}: {
  text: string;
  shown: number;
  as: "h2" | "p";
  className: string;
  id?: string;
}) {
  const letters = Array.from(text);
  const k = Math.min(Math.max(shown, 0), letters.length);
  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {letters.slice(0, Math.max(k - 1, 0)).join("")}
        <span className={`an-cur${k > 0 && k < letters.length ? " is-caret" : ""}`}>
          {k > 0 ? letters[k - 1] : ""}
        </span>
        <span className="an-rest">{letters.slice(k).join("")}</span>
      </span>
    </Tag>
  );
}

export function AutoTypeSplit({
  title,
  paragraphs,
  headingId,
}: {
  title?: string;
  paragraphs: string[];
  headingId?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const texts = title ? [title, ...paragraphs] : paragraphs;
  const total = texts.reduce((n, t) => n + Array.from(t).length, 0);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setCount(total));
      return () => cancelAnimationFrame(id);
    }
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [total]);

  useEffect(() => {
    if (!started) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const n = Math.min(total, Math.floor(((now - t0) / 1000) * CHARS_PER_SECOND));
      setCount(n);
      if (n < total) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, total]);

  // Characters available to each text, in order.
  const lens = texts.map((t) => Array.from(t).length);
  const shownFor = lens.map((len, i) =>
    Math.max(0, Math.min(len, count - lens.slice(0, i).reduce((a, b) => a + b, 0))),
  );

  const paras = (title ? shownFor.slice(1) : shownFor).map((s, i) => (
    <Typed key={i} as="p" className="an-p" text={paragraphs[i]} shown={s} />
  ));

  return (
    <div ref={rootRef} className={`an-wrap${title ? " an-split" : ""}`}>
      {title ? (
        <Typed as="h2" className="an-h2" id={headingId} text={title} shown={shownFor[0]} />
      ) : null}
      <div className="an-col">{paras}</div>
    </div>
  );
}
