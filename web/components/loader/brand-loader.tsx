"use client";

import { useEffect, useRef, useState } from "react";

/**
 * First-visit brand loader: the ATG badge as two stacked layers. The outer ring
 * (zigzag edge + circular text) spins, the inner disc (ring + monogram) flips
 * around its vertical axis. Styles and keyframes are under "Brand loader" in
 * globals.css; the layers come from scripts/split-logo.mjs.
 *
 * Server-rendered, so there is no white flash. The inline script in the root
 * layout marks <html data-loader="skip"> when this session has already seen it.
 * Debug: ?loader=hold keeps it on screen, ?loader=slow runs it 8x slower,
 * ?loader=delay holds it for 6 s and then exits normally (to test the exit).
 */
const SEEN_KEY = "atg-loader-seen";
const MIN_MS = 900;
const MIN_MS_REDUCED = 400;
const MAX_MS = 3000;
const DELAY_TEST_MS = 6000;
const EXIT_MS = 400;
const EXIT_MS_REDUCED = 300;

export function BrandLoader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"on" | "exiting" | "gone">("on");

  useEffect(() => {
    const root = rootRef.current;
    if (!root || document.documentElement.dataset.loader === "skip") return;

    const mode = new URLSearchParams(location.search).get("loader");
    if (mode === "slow") root.style.setProperty("--atg-k", "8");

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const unlock = () => {
      html.style.overflow = prevOverflow;
    };

    if (mode === "hold") return unlock;

    let loaded = document.readyState === "complete";
    let minElapsed = false;
    let exited = false;
    let goneTimer: ReturnType<typeof setTimeout> | undefined;

    const exit = () => {
      if (exited) return;
      exited = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* storage blocked: the loader just shows again next time */
      }
      unlock();
      setPhase("exiting");
      goneTimer = setTimeout(() => setPhase("gone"), reduced ? EXIT_MS_REDUCED : EXIT_MS);
    };
    const check = () => {
      if (loaded && minElapsed) exit();
    };
    const onLoad = () => {
      loaded = true;
      check();
    };

    const minTimer = setTimeout(
      () => {
        minElapsed = true;
        check();
      },
      mode === "delay" ? DELAY_TEST_MS : reduced ? MIN_MS_REDUCED : MIN_MS,
    );
    const maxTimer = setTimeout(exit, mode === "delay" ? DELAY_TEST_MS + MAX_MS : MAX_MS);
    if (!loaded) addEventListener("load", onLoad, { once: true });

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
      clearTimeout(goneTimer);
      removeEventListener("load", onLoad);
      unlock();
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      ref={rootRef}
      className={`atg-loader${phase === "exiting" ? " is-exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="atg-loader__logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="atg-loader__outer" src="/brand/atg-outer.webp" alt="" width={512} height={512} />
        <div className="atg-loader__flip">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="atg-loader__inner" src="/brand/atg-inner.webp" alt="" width={512} height={512} />
        </div>
      </div>
    </div>
  );
}
