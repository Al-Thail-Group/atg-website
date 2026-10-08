"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const PHOTOS = [
  {
    src: "/who/who-3.jpg",
    alt: "Al Thail Group employees standing in a circle holding hands in the yard at Sohar",
  },
  {
    src: "/who/who-4.jpg",
    alt: "Workers in hi-vis vests and hard hats loading a bucket with a chain hoist inside the Sohar plant",
  },
  {
    src: "/who/who-5.jpg",
    alt: "Workers in hi-vis vests and hard hats operating the ingot casting line at the Sohar plant",
  },
];

/**
 * "Who we are" photo slideshow. The photos are only requested once the whole
 * page has finished loading, and the frame (photos plus cinematic grade) fades
 * and rises in like the text beside it once the first photo has arrived, so the
 * empty frame and its vignette are never seen.
 */
export function WhoPhotos() {
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      const id = setTimeout(() => setRequested(true), 0);
      return () => clearTimeout(id);
    }
    const go = () => setRequested(true);
    addEventListener("load", go, { once: true });
    return () => removeEventListener("load", go);
  }, []);

  return (
    <div className={`an-who-media an-who-media--show${ready ? " is-loaded" : ""}`}>
      {PHOTOS.map((p, i) => (
        <figure key={p.src} className="an-who-img" data-i={i}>
          <div className="an-shot__ph">
            {requested ? (
              <Image
                src={p.src}
                alt={p.alt}
                fill
                unoptimized
                loading="eager"
                fetchPriority="low"
                sizes="(min-width: 860px) 1340px, 100vw"
                className="an-shot__img"
                onLoad={i === 0 ? () => setReady(true) : undefined}
                ref={
                  i === 0
                    ? (el) => {
                        // Already cached/decoded before React attached onLoad.
                        if (el && el.complete && el.naturalWidth > 0) setReady(true);
                      }
                    : undefined
                }
              />
            ) : null}
          </div>
        </figure>
      ))}
    </div>
  );
}
