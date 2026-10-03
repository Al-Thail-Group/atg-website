"use client";

import { useEffect } from "react";

/**
 * Motion layer for /about-new. The page is complete server-rendered HTML; this
 * component adds, after mount only:
 *   - the scroll-craft engine (stylesheet + script from /sc-engine, injected on
 *     mount and removed on unmount, so no other route ever sees it),
 *   - the typewriter text and the row / photo state of the two pinned acts.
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
    const typePins = Array.from(
      root.querySelectorAll<HTMLElement>("[data-an-typepin]"),
    );
    const applyMode = () => {
      const compact = compactMQ.matches;
      // "Who we are": pinned while its text types out (not on phones / short windows).
      typePins.forEach((el) => {
        if (compact || el.hasAttribute("data-an-done")) el.removeAttribute("data-an-pinned");
        else el.setAttribute("data-an-pinned", "");
      });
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
      pinFrom: number;
      pinEnd: number;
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
      const pinWin = (el.getAttribute("data-an-type-pin") ?? "").split(" ").map(Number);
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
      typed.push({
        el,
        sec,
        letters: Array.from(original),
        typedNode,
        cur,
        rest,
        from,
        end,
        pinFrom: pinWin[0],
        pinEnd: pinWin[1],
        shown: 0,
        original,
      });
    });

    const measure = () => {
      root.style.setProperty("--an-header-h", `${header?.offsetHeight ?? 97}px`);
    };

    // When "Who we are" has finished typing, release its pin so the page scrolls
    // normally from there. The scroll position is corrected by exactly the
    // height removed, so nothing visibly moves.
    const unpin = (sec: HTMLElement, H: number) => {
      const stick = sec.querySelector<HTMLElement>(".an-whopin__stick");
      const r = sec.getBoundingClientRect();
      // Keep whatever the reader is looking at where it is: the next section if
      // it is on screen (the pinned content ends right above it, so that stays put
      // too), otherwise the pinned content while it is on screen.
      let ref: Element | null = null;
      const next = sec.nextElementSibling;
      const sr = stick?.getBoundingClientRect();
      if (next && r.top <= H + 1 && next.getBoundingClientRect().top < innerHeight) ref = next;
      else if (stick && sr && sr.bottom > H + 20 && sr.top < innerHeight - 20) ref = stick;
      else if (r.top <= H + 1) ref = next;
      const before = ref ? ref.getBoundingClientRect().top : 0;
      sec.removeAttribute("data-an-pinned");
      if (ref) {
        const delta = ref.getBoundingClientRect().top - before;
        if (Math.abs(delta) > 0.5) scrollBy({ top: delta, behavior: "instant" });
      }
      engine?.layout();
    };

    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      const H = header?.offsetHeight ?? 97;
      const live = !reduce;

      // Typewriter: letters shown = scroll progress through this element's window.
      for (const t of typed) {
        const r = t.sec.getBoundingClientRect();
        const n = t.letters.length;
        let from = t.from;
        let end = t.end;
        let p = (vh - r.top) / (r.height + vh);
        if (t.sec.hasAttribute("data-an-pinned") && !Number.isNaN(t.pinFrom)) {
          // pinned: typing starts as the section pops up from the bottom of the
          // screen and runs on through the stuck distance
          const stick = t.sec.querySelector<HTMLElement>(".an-whopin__stick");
          const S = vh - 80;
          p = (S - r.top) / Math.max(S - H + (r.height - (stick?.offsetHeight ?? 0)), 1);
          from = t.pinFrom;
          end = t.pinEnd;
        }
        // Once the whole section has been typed it stays fully shown (one-way).
        const k = t.sec.hasAttribute("data-an-done")
          ? n
          : Math.round(clamp((p - from) / Math.max(end - from, 0.001)) * n);
        if (k === t.shown) continue;
        t.shown = k;
        t.typedNode.nodeValue = t.letters.slice(0, Math.max(k - 1, 0)).join("");
        t.cur.textContent = k > 0 ? t.letters[k - 1] : "";
        t.cur.classList.toggle("is-caret", k > 0 && k < n);
        t.rest.textContent = t.letters.slice(k).join("");
        t.el.classList.toggle("is-started", k > 0);
      }
      // "Who we are" photos: the first shows once typing starts, the second takes
      // over when the text is half typed (reversible).
      for (const sec of typePins) {
        let n = 0;
        let k = 0;
        for (const t of typed) {
          if (t.sec !== sec) continue;
          n += t.letters.length;
          k += t.shown;
        }
        if (n > 0 && k >= n && !sec.hasAttribute("data-an-done")) {
          sec.setAttribute("data-an-done", "");
          if (sec.hasAttribute("data-an-pinned")) unpin(sec, H);
        }
        const half = n > 0 && k / n >= 0.5;
        sec.classList.toggle("is-img1", k > 0 && !half);
        sec.classList.toggle("is-img2", half);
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
    const boot = () => {
      if (cancelled || !window.ScrollCraft) return;
      applyMode();
      engine = window.ScrollCraft.mount(root);
      root.classList.add("an-js");
      remeasure();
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
      engine?.destroy();
      engine = null;
      styleEl?.remove();
      root.classList.remove("an-js");
      typePins.forEach((el) => {
        el.removeAttribute("data-an-pinned");
        el.removeAttribute("data-an-done");
        el.classList.remove("is-img1", "is-img2");
      });
      for (const t of typed) {
        t.el.textContent = t.original;
        t.el.classList.remove("is-started");
      }
      root.querySelectorAll("[data-an-ready]").forEach((e) => e.removeAttribute("data-an-ready"));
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
