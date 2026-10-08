"use client";

import { useEffect } from "react";

/**
 * Motion layer for /about. The page is complete server-rendered HTML; this
 * component adds, after mount only:
 *   - the scroll-craft engine (stylesheet + script from /sc-engine, injected on
 *     mount and removed on unmount, so no other route ever sees it),
 *   - the row / photo state of the two pinned acts.
 * prefers-reduced-motion: the engine is not loaded at all and every block
 * stays readable.
 */

type EngineApi = { destroy(): void; layout(): void };
declare global {
  interface Window {
    ScrollCraft?: { mount(root: Element, opts?: object): EngineApi };
  }
}

const ENGINE_JS = "/sc-engine/scrollcraft.js";
const ENGINE_CSS = "/sc-engine/scrollcraft.css";

// The script is cached for the life of the tab (loading it twice would only
// redefine the global); the stylesheet and every instance are per-mount.
let scriptPromise: Promise<void> | null = null;
function loadScript(): Promise<void> {
  if (window.ScrollCraft) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = ENGINE_JS;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => {
        scriptPromise = null;
        reject(new Error("scroll engine failed to load"));
      };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

export function ScrollLayer() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-about-new]");
    if (!root) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const compactMQ = matchMedia("(max-width: 859px), (max-height: 640px)");
    const header = document.querySelector("header");

    let cancelled = false;
    let engine: EngineApi | null = null;
    let raf = 0;
    let styleEl: HTMLStyleElement | null = null;

    // ---- the two pinned acts ------------------------------------------------
    const pins = Array.from(
      root.querySelectorAll<HTMLElement>("[data-an-pin]"),
    ).map((el) => ({
      el,
      span: el.getAttribute("data-sc-span") ?? "3",
      stage: el.querySelector<HTMLElement>("[data-sc-stage]"),
      rows: Array.from(el.querySelectorAll<HTMLElement>("[data-an-row]")),
      stages: Array.from(el.querySelectorAll<HTMLElement>("[data-an-stage]")),
      dots: Array.from(el.querySelectorAll<HTMLElement>("[data-an-dot]")),
    }));

    // Pinning only suits a tall, wide viewport: on phones and short windows the
    // pinned acts become ordinary flow and their rows reveal as they are read.
    const applyMode = () => {
      const compact = compactMQ.matches;
      for (const p of pins) {
        if (compact) {
          p.el.setAttribute("data-sc-act", "flow");
          p.el.removeAttribute("data-sc-span");
          p.stage?.removeAttribute("data-sc-stage");
          p.el.style.height = "";
        } else {
          p.el.setAttribute("data-sc-act", "pin");
          // Story pin: size it so one stage is just under two mouse-wheel notches
          // (about 200px), i.e. two scroll steps change the photo.
          let span = p.span;
          if (p.stages.length) {
            const H = header?.offsetHeight ?? 97;
            const travel = (p.stages.length * 192) / 0.97;
            span = ((travel + innerHeight - H) / innerHeight).toFixed(3);
          }
          p.el.setAttribute("data-sc-span", span);
          p.stage?.setAttribute("data-sc-stage", "");
        }
      }
    };

    const measure = () => {
      root.style.setProperty("--an-header-h", `${header?.offsetHeight ?? 97}px`);
    };

    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      const H = header?.offsetHeight ?? 97;
      const live = !reduce;

      // Pinned acts: rows switch on as the pin progresses (or as they are read,
      // when the act has fallen back to ordinary flow).
      if (!live || !engine) return;
      const stageH = vh - H;
      for (const p of pins) {
        const pinned = p.el.getAttribute("data-sc-act") === "pin";
        const r = p.el.getBoundingClientRect();
        const n = p.rows.length;
        if (pinned) {
          const prog = clamp((H - r.top) / Math.max(r.height - stageH, 1));
          p.rows.forEach((row, i) => {
            row.classList.toggle("is-on", prog >= 0.05 + (i * 0.8) / Math.max(n - 1, 1));
          });
          // Photo stages: one at a time, switched by scroll position.
          const m = p.stages.length;
          if (m) {
            const active = Math.min(m - 1, Math.floor((prog / 0.97) * m));
            p.stages.forEach((st, i) => st.classList.toggle("is-active", i === active));
            p.el.classList.toggle("is-first", active === 0);
            // The photo appears once half of the photo window is on screen.
            p.el.classList.toggle("is-fit", r.top <= vh - stageH * 0.5);
            p.dots.forEach((d, i) => d.classList.toggle("is-on", i <= active));
          }
        } else {
          p.rows.forEach((row) => {
            row.classList.toggle("is-on", row.getBoundingClientRect().top < vh * 0.8);
          });
        }
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    // ---- engine lifecycle ---------------------------------------------------
    // The fade-in text (data-sc-in / data-sc-stagger) is hidden by CSS from the
    // first paint and revealed by the engine. If the engine cannot start, show
    // all of it so real content is never left invisible.
    const revealAll = () => {
      root
        .querySelectorAll("[data-sc-in], [data-sc-stagger] > *")
        .forEach((el) => el.classList.add("sc-in"));
    };
    const boot = () => {
      if (cancelled || !window.ScrollCraft) return;
      try {
        applyMode();
        engine = window.ScrollCraft.mount(root);
        root.classList.add("an-js");
        remeasure();
      } catch {
        engine = null;
        revealAll();
      }
    };
    const onModeChange = () => {
      if (!engine) return;
      engine.destroy();
      engine = null;
      boot();
    };

    if (!reduce) {
      // The engine stylesheet has unlayered global rules (a { color: inherit },
      // body, *) that would beat Tailwind's layered utilities and restyle the
      // site's header, buttons and footer. Inject it inside the lowest-priority
      // cascade layer instead, ahead of the site's own layers, unmodified.
      const cssReady = fetch(ENGINE_CSS)
        .then((r) => (r.ok ? r.text() : Promise.reject(new Error("engine css"))))
        .then((css) => {
          if (cancelled) return;
          const el = document.createElement("style");
          el.textContent = `@layer sc-engine, theme, base, components, utilities;
@layer sc-engine {
${css}
}`;
          document.head.prepend(el);
          styleEl = el;
        });
      Promise.all([cssReady, loadScript()]).then(boot, () => {
        // Engine unavailable: show all the fade-in text.
        if (!cancelled) revealAll();
      });
      compactMQ.addEventListener("change", onModeChange);
    }

    measure();
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", remeasure, { passive: true });
    const ro = new ResizeObserver(remeasure);
    ro.observe(root);
    document.fonts?.ready.then(() => {
      if (!cancelled) remeasure();
    });

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", remeasure);
      compactMQ.removeEventListener("change", onModeChange);
      ro.disconnect();
      engine?.destroy();
      engine = null;
      styleEl?.remove();
      root.classList.remove("an-js");
      root.style.removeProperty("--an-header-h");
      for (const p of pins) {
        p.rows.forEach((row) => row.classList.remove("is-on"));
        p.stages.forEach((st) => st.classList.remove("is-active"));
        p.el.classList.remove("is-first");
        p.el.classList.remove("is-fit");
        p.dots.forEach((d) => d.classList.remove("is-on"));
      }
    };
  }, []);

  return null;
}
