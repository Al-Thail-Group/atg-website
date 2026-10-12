"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const DEFAULT_SLIDES = [1, 2, 3, 4].map((n) => `/dismantling-hero/slide-${n}.jpg`);
const INTERVAL_MS = 3500;

/** Hero background: the photos crossfade to the next one every 3.5 s, looping. */
export function HeroSlides({ slides = DEFAULT_SLIDES, positions = [], sizes = "100vw" }: { slides?: string[]; positions?: string[]; sizes?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div aria-hidden className="an-slides">
      {slides.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={n === 0}
          sizes={sizes}
          style={positions[n] ? { objectPosition: positions[n] } : undefined}
          className={`an-slides__img ${n === i ? "is-on" : ""}`}
        />
      ))}
    </div>
  );
}
