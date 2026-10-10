"use client";

import { useEffect, useState } from "react";
import { StoryPhoto } from "./story-photo";

const INTERVAL_MS = 4000;

type Slide = { label: string; text: string; src: string; alt: string };

/**
 * "Our story" as an auto-advancing slideshow: a new photo every 4 seconds with
 * the same blur dissolve the other About photos use. The chapter title and
 * intro sit over the first photo only. Dots jump to a slide (and restart the
 * 4-second timer). Reduced motion: no auto-advance, the dots still work.
 */
export function StorySlideshow({
  id,
  title,
  paragraphs,
  slides,
}: {
  id: string;
  title: string;
  paragraphs: string[];
  slides: Slide[];
}) {
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(0); // bumped by a dot click to restart the timer

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [slides.length, tick]);

  return (
    <div className="an-ss">
      {slides.map((s, i) => (
        <figure key={s.label} className={`an-ss__slide${i === active ? " is-active" : ""}`}>
          <StoryPhoto src={s.src} alt={s.alt} />
          <div aria-hidden className="an-ss__shade" />
          <figcaption className="an-ss__cap">
            <h3 className="an-ss__h">{s.label}</h3>
            <p className="an-ss__p">{s.text}</p>
          </figcaption>
        </figure>
      ))}
      <div className={`an-ss__head an-wrap${active === 0 ? " is-on" : ""}`}>
        <h2 id={id} className="an-h2">
          {title}
        </h2>
        {paragraphs.map((p) => (
          <p key={p} className="an-p">
            {p}
          </p>
        ))}
      </div>
      <div className="an-ss__dots an-wrap">
        {slides.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-label={`Show ${s.label}`}
            aria-current={i === active}
            className={i === active ? "is-on" : ""}
            onClick={() => {
              setActive(i);
              setTick((t) => t + 1);
            }}
          />
        ))}
      </div>
    </div>
  );
}
