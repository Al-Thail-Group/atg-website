"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * One story photo. It is only requested once its panel is within ~900px
 * of the viewport, so the seven photos (about 1 MB) never compete with the
 * hero and the first paint. Without JavaScript a plain <img> is served instead.
 */
export function StoryPhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="an-shot__ph">
      {show ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          loading="eager"
          fetchPriority="low"
          sizes="(min-width: 860px) 1340px, 100vw"
          className="an-shot__img"
        />
      ) : null}
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="an-shot__img" />
      </noscript>
    </div>
  );
}
