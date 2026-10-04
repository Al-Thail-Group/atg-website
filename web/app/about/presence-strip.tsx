"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export type StripItem = {
  /** Photo; without it the frame is an empty placeholder. */
  src?: string;
  /** Optional caption shown over the bottom of the frame. */
  title?: string;
  text?: string;
};

// About page: test images, alternating; swap for the real photos later.
const DEFAULT_ITEMS: StripItem[] = Array.from({ length: 10 }, (_, i) => ({
  src: i % 2 === 0 ? "/presence/presence-01.png" : "/presence/presence-10.png",
}));
// Share of each step spent holding the current photo fully shown before the next wipes in.
const HOLD = 0.45;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Pinned frame; scrolling wipes each next photo over the last, left to right. */
export function PresenceStrip({
  title,
  items = DEFAULT_ITEMS,
  headingId = "an-presence",
}: {
  title: string;
  items?: StripItem[];
  headingId?: string;
}) {
  const N = items.length;
  const outer = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLElement | null)[]>([]);
  const done = useRef(false); // once every photo has been shown, scrolling back up keeps the last one

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const o = outer.current;
      if (!o) return;
      const r = o.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
      if (p >= 1 && !done.current) {
        // Seen everything: collapse the pinned scroll room so one scroll up leaves the section.
        done.current = true;
        const y = window.scrollY;
        // Keep the stage exactly where it is on screen (it was pinned, or just leaving).
        const stageTop = Math.min(0, r.bottom - window.innerHeight);
        o.style.height = `${window.innerHeight}px`;
        window.scrollTo({ top: y + r.top - stageTop, behavior: "instant" });
      }
      const pos = (done.current ? 1 : p) * (N - 1 + HOLD);
      frames.current.forEach((f, i) => {
        if (!f || i === 0) return;
        const k = clamp((pos - (i - 1) - HOLD) / (1 - HOLD));
        f.style.clipPath = `inset(0 ${((1 - k) * 100).toFixed(2)}% 0 0)`;
      });
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [N]);

  return (
    <div ref={outer} className="ps" style={{ height: `${N * 72}vh` }}>
      <div className="ps-stick">
        <h2 id={headingId} className="an-h2 ps-title">
          {title}
        </h2>
        <div className="ps-track">
          {items.map((it, i) => (
            <figure
              key={i}
              ref={(el) => {
                frames.current[i] = el;
              }}
              className={`ps-frame${it.src ? "" : " ps-frame--ph"}`}
            >
              {it.src ? (
                <Image src={it.src} alt="" fill sizes="70vw" className="ps-media object-cover" />
              ) : null}
              {it.title ? (
                <figcaption className="ps-cap">
                  <span className="ps-cap__n">Step {i + 1}</span>
                  <strong className="ps-cap__t">{it.title}</strong>
                  {it.text ? <span className="ps-cap__p">{it.text}</span> : null}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
