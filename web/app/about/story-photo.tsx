"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * One photo that is requested late, so photos never compete with the hero and
 * the first paint. By default it loads once its panel is within ~900px of the
 * viewport; with `onScroll` it waits for the first scroll (or 6s). Without
 * JavaScript a plain <img> is served instead.
 */
export function StoryPhoto({
  src,
  alt,
  onScroll = false,
}: {
  src: string;
  alt: string;
  onScroll?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (onScroll) {
      const go = () => {
        setShow(true);
        removeEventListener("scroll", go);
        clearTimeout(timer);
      };
      const timer = window.setTimeout(go, 6000);
      addEventListener("scroll", go, { passive: true });
      return () => {
        removeEventListener("scroll", go);
        clearTimeout(timer);
      };
    }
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
  }, [onScroll]);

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
