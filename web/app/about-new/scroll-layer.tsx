"use client";

import { useEffect, useRef } from "react";

/**
 * Motion layer for /about-new. The page is complete server-rendered HTML; this
 * component adds, after mount only:
 *   - the scroll-craft engine (stylesheet + script from /sc-engine, injected on
 *     mount and removed on unmount, so no other route ever sees it),
 *   - "the recovery line": a rail that starts rough and straightens as the page
 *     is read, with a tick per chapter that turns green once passed,
 *   - row-by-row state for the two pinned acts.
 * prefers-reduced-motion: the engine is not loaded at all; the rail shows its
 * final, clean state and every block stays readable.
 */

type EngineApi = { destroy(): void };
declare global {
  interface Window {
    ScrollCraft?: { mount(root: Element, opts?: object): EngineApi };
  }
}

const ENGINE_JS = "/sc-engine/scrollcraft.js";
const ENGINE_CSS = "/sc-engine/scrollcraft.css";
const SVG_NS = "http://www.w3.org/2000/svg";
const POINTS = 72;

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

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Pixelation transition for the story photos. A canvas over the photo panel
 * paints the outgoing photo in growing blocks, swaps to the incoming photo at
 * the coarsest step, then shrinks the blocks back to sharp. Falls back to the
 * plain CSS cross-fade when a photo isn't decoded yet.
 */
function createPixelFx(host: HTMLElement, imgs: (HTMLImageElement | null)[]) {
  const canvas = document.createElement("canvas");
  canvas.className = "an-pixel";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const small = document.createElement("canvas");
  const sctx = small.getContext("2d");
  const SIZES = [3, 6, 12, 22, 38, 64]; // block size in CSS px, per step
  const STEP = 55; // ms per step: 6 steps out + 6 steps in, about 0.66s
  let raf = 0;
  let start = 0;
  let from = 0;
  let to = 0;
  let pending = -1;
  let current = 0;

  const ready = (i: number) => {
    const im = imgs[i];
    return !!im && im.complete && im.naturalWidth > 0;
  };

  function paint(i: number, block: number) {
    const im = imgs[i];
    if (!ctx || !sctx || !im) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(host.clientWidth * dpr));
    const h = Math.max(1, Math.round(host.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const b = Math.max(1, Math.round(block * dpr));
    const sw = Math.max(1, Math.ceil(w / b));
    const sh = Math.max(1, Math.ceil(h / b));
    small.width = sw;
    small.height = sh;
    // object-fit: cover crop of the source photo
    const ir = im.naturalWidth / im.naturalHeight;
    const cr = w / h;
    let sx = 0;
    let sy = 0;
    let sW = im.naturalWidth;
    let sH = im.naturalHeight;
    if (ir > cr) {
      sW = im.naturalHeight * cr;
      sx = (im.naturalWidth - sW) / 2;
    } else {
      sH = im.naturalWidth / cr;
      sy = (im.naturalHeight - sH) / 2;
    }
    sctx.imageSmoothingEnabled = true;
    sctx.drawImage(im, sx, sy, sW, sH, 0, 0, sw, sh);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(small, 0, 0, sw, sh, 0, 0, sw * b, sh * b);
    if (window.innerWidth >= 860) {
      // same dark gradients the CSS puts over the photo, so there is no jump
      const g1 = ctx.createLinearGradient(0, h, 0, h * 0.42);
      g1.addColorStop(0, "rgba(0,0,0,0.72)");
      g1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);
      const g2 = ctx.createLinearGradient(w, 0, w * 0.45, 0);
      g2.addColorStop(0, "rgba(0,0,0,0.38)");
      g2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function tick(now: number) {
    raf = 0;
    const k = Math.floor((now - start) / STEP);
    const n = SIZES.length;
    if (k >= 2 * n) {
      canvas.style.display = "none";
      current = to;
      if (pending >= 0 && pending !== current) {
        const next = pending;
        pending = -1;
        go(current, next);
      }
      return;
    }
    paint(k < n ? from : to, SIZES[k < n ? k : 2 * n - 1 - k]);
    raf = requestAnimationFrame(tick);
  }

  function go(f: number, t: number) {
    if (raf) {
      pending = t; // finish this transition, then continue to the latest photo
      return;
    }
    if (!ready(f) || !ready(t)) return;
    from = f;
    to = t;
    start = performance.now();
    canvas.style.display = "block";
    raf = requestAnimationFrame(tick);
  }

  return {
    go,
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      canvas.remove();
    },
  };
}
type PixelFx = ReturnType<typeof createPixelFx>;

export function ScrollLayer() {
  const railRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const ticksRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-about-new]");
    const rail = railRef.current;
    const base = baseRef.current;
    const fill = fillRef.current;
    const ticksG = ticksRef.current;
    if (!root || !rail || !base || !fill || !ticksG) return;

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
      fx: null as PixelFx | null,
      lastActive: 0,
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
          // Story pin: size it so one stage is just under one mouse-wheel notch
          // (about 100px), i.e. a single scroll step changes the photo.
          let span = p.span;
          if (p.stages.length) {
            const H = header?.offsetHeight ?? 97;
            const travel = (p.stages.length * 96) / 0.97;
            span = ((travel + innerHeight - H) / innerHeight).toFixed(3);
          }
          p.el.setAttribute("data-sc-span", span);
          p.stage?.setAttribute("data-sc-stage", "");
        }
      }
    };

    // ---- typewriter text ----------------------------------------------------
    // Each [data-an-type] element becomes: typed text + the letter at the caret
    // + the not-yet-typed remainder (visibility:hidden, so it still takes up
    // its space and the wrapping never changes). Three nodes per element, not
    // one per letter. A visually hidden copy keeps the full text for screen
    // readers; the original text is restored on unmount.
    type Typed = {
      el: HTMLElement;
      sec: HTMLElement;
      letters: string[];
      typedNode: Text;
      cur: HTMLElement;
      rest: HTMLElement;
      from: number;
      end: number;
      shown: number;
      original: string;
    };
    const typed: Typed[] = [];
    root.querySelectorAll<HTMLElement>("[data-an-type]").forEach((el) => {
      if (reduce) {
        el.setAttribute("data-an-ready", "");
        return;
      }
      const [from, end] = (el.getAttribute("data-an-type") ?? "0 1").split(" ").map(Number);
      const original = el.textContent ?? "";
      const sec = el.closest<HTMLElement>("[data-an-chapter]") ?? root;
      const sr = document.createElement("span");
      sr.className = "sr-only";
      sr.textContent = original;
      const vis = document.createElement("span");
      vis.setAttribute("aria-hidden", "true");
      const typedNode = document.createTextNode("");
      const cur = document.createElement("span");
      cur.className = "an-cur";
      const rest = document.createElement("span");
      rest.className = "an-rest";
      rest.textContent = original;
      vis.append(typedNode, cur, rest);
      el.textContent = "";
      el.append(sr, vis);
      el.setAttribute("data-an-ready", "");
      typed.push({ el, sec, letters: Array.from(original), typedNode, cur, rest, from, end, shown: 0, original });
    });

    // ---- recovery line ------------------------------------------------------
    const rng = seeded(1998);
    const noiseA = Array.from({ length: POINTS }, () => rng() * 2 - 1);
    const noiseB = Array.from({ length: POINTS }, () => rng() * 2 - 1);
    const noise = noiseA.map((a, i) => 0.7 * a + 0.3 * noiseB[i]);
    const noiseAt = (f: number) => {
      const x = clamp(f) * (POINTS - 1);
      const i = Math.floor(x);
      const j = Math.min(i + 1, POINTS - 1);
      return noise[i] + (noise[j] - noise[i]) * (x - i);
    };

    const chapters = Array.from(
      root.querySelectorAll<HTMLElement>("[data-an-chapter]"),
    );
    let tickF: number[] = [];
    let tickEls: SVGCircleElement[] = [];
    let railW = 28;
    let railH = 600;
    let lastKey = "";

    const setHeaderVar = () => {
      const h = `${header?.offsetHeight ?? 97}px`;
      root.style.setProperty("--an-header-h", h);
      rail.style.setProperty("--an-header-h", h);
    };

    const measure = () => {
      setHeaderVar();
      const wr = root.getBoundingClientRect();
      const wrapTop = wr.top + scrollY;
      const span = Math.max(wr.height - innerHeight * 0.55, 1);
      tickF = chapters.map((c) =>
        clamp((c.getBoundingClientRect().top + scrollY - wrapTop) / span),
      );
      railW = rail.clientWidth || 28;
      railH = rail.clientHeight || 600;
      while (ticksG.firstChild) ticksG.removeChild(ticksG.firstChild);
      tickEls = tickF.map(() => {
        const c = document.createElementNS(SVG_NS, "circle");
        c.setAttribute("r", railW < 20 ? "2.5" : "4");
        c.setAttribute("class", "an-rail__tick");
        ticksG.appendChild(c);
        return c;
      });
      lastKey = "";
    };

    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      const y = scrollY;
      const H = header?.offsetHeight ?? 97;
      const wr = root.getBoundingClientRect();
      const wrapTop = wr.top + y;
      const span = Math.max(wr.height - vh * 0.55, 1);
      const live = !reduce;
      const P = live ? clamp((y + vh * 0.45 - wrapTop) / span) : 1;

      // Rail: visible while the page is being read, rough at the top of the
      // page, exactly straight at the end.
      rail.dataset.show = wr.top < vh * 0.6 && wr.bottom > vh * 0.4 ? "1" : "0";
      const ampMax = railW < 20 ? 2.5 : 6;
      const amp = P >= 0.995 ? 0 : ampMax * Math.pow(1 - P, 1.6);
      const key = `${railW}x${railH}:${amp.toFixed(2)}`;
      if (key !== lastKey) {
        lastKey = key;
        const mid = railW / 2;
        let d = "";
        for (let i = 0; i < POINTS; i++) {
          const f = i / (POINTS - 1);
          d += `${i ? "L" : "M"}${(mid + amp * noise[i]).toFixed(2)} ${(f * railH).toFixed(1)}`;
        }
        base.setAttribute("d", d);
        fill.setAttribute("d", d);
        tickEls.forEach((c, i) => {
          c.setAttribute("cx", (mid + amp * noiseAt(tickF[i])).toFixed(2));
          c.setAttribute("cy", (tickF[i] * railH).toFixed(1));
        });
      }
      fill.style.strokeDashoffset = String(1 - P);
      tickEls.forEach((c, i) => {
        c.dataset.on = P >= tickF[i] - 0.002 ? "1" : "0";
      });

      // Typewriter: letters shown = scroll progress through this element's window.
      for (const t of typed) {
        const r = t.sec.getBoundingClientRect();
        const p = (vh - r.top) / (r.height + vh);
        const n = t.letters.length;
        const k = Math.round(clamp((p - t.from) / Math.max(t.end - t.from, 0.001)) * n);
        if (k === t.shown) continue;
        t.shown = k;
        t.typedNode.nodeValue = t.letters.slice(0, Math.max(k - 1, 0)).join("");
        t.cur.textContent = k > 0 ? t.letters[k - 1] : "";
        t.cur.classList.toggle("is-caret", k > 0 && k < n);
        t.rest.textContent = t.letters.slice(k).join("");
        t.el.classList.toggle("is-started", k > 0);
      }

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
            p.dots.forEach((d, i) => d.classList.toggle("is-on", i <= active));
            if (active !== p.lastActive) {
              const host = p.el.querySelector<HTMLElement>(".an-shots");
              if (host) {
                p.fx ??= createPixelFx(
                  host,
                  p.stages.map((st) => st.querySelector<HTMLImageElement>("img")),
                );
                p.fx.go(p.lastActive, active);
              }
              p.lastActive = active;
            }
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
    const boot = () => {
      if (cancelled || !window.ScrollCraft) return;
      applyMode();
      engine = window.ScrollCraft.mount(root);
      root.classList.add("an-js");
      remeasure();
    };
    const dropFx = () => {
      for (const p of pins) {
        p.fx?.destroy();
        p.fx = null;
        p.lastActive = 0;
      }
    };
    const onModeChange = () => {
      if (!engine) return;
      dropFx();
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
        /* engine unavailable: the page stays plain and fully readable */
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
      dropFx();
      engine?.destroy();
      engine = null;
      styleEl?.remove();
      root.classList.remove("an-js");
      for (const t of typed) {
        t.el.textContent = t.original;
        t.el.classList.remove("is-started");
      }
      root.querySelectorAll("[data-an-ready]").forEach((e) => e.removeAttribute("data-an-ready"));
      root.style.removeProperty("--an-header-h");
      for (const p of pins) {
        p.rows.forEach((row) => row.classList.remove("is-on"));
        p.stages.forEach((st) => st.classList.remove("is-active"));
        p.dots.forEach((d) => d.classList.remove("is-on"));
      }
    };
  }, []);

  return (
    <div ref={railRef} className="an-rail" aria-hidden data-show="0">
      <svg width="100%" height="100%" fill="none" strokeLinejoin="round">
        <path ref={baseRef} className="an-rail__base" strokeWidth="1.5" d="M14 0V600" />
        <path
          ref={fillRef}
          className="an-rail__fill"
          strokeWidth="2.5"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset="0"
          d="M14 0V600"
        />
        <g ref={ticksRef} />
      </svg>
    </div>
  );
}
