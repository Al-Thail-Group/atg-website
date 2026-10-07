"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDES = [1, 2, 3, 4].map((n) => `/dismantling-hero/slide-${n}.jpg`);
const INTERVAL_MS = 3500;

/** Hero background: the photos crossfade to the next one every 3.5 s, looping. */
export function HeroSlides() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div aria-hidden className="an-slides">
      {SLIDES.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={n === 0}
          sizes="100vw"
          className={`an-slides__img ${n === i ? "is-on" : ""}`}
        />
      ))}
    </div>
  );
}
