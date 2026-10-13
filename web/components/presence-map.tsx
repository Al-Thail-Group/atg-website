"use client";

import { useEffect, useRef, useState } from "react";
import { GULF_MAP as M, OMAN_UAE_BORDER } from "@/lib/gulf-map";

/**
 * Our presence: a dot-matrix map of the Gulf with Al Thail's locations lighting up one
 * by one, linked to the Sohar Industrial Hub by drawn arcs, while the counter climbs.
 *
 * Locations marked `verified` use exact coordinates (from Google Plus Codes) and link to Google Maps.
 * The others are APPROXIMATE (town level), not linked, and need their Plus Codes from management.
 */

type Loc = { name: string; lon: number; lat: number; hub?: boolean; verified?: boolean; country?: "UAE" };

/** Google Maps link; only for locations whose coordinates are verified (from Google Plus Codes). */
const mapsUrl = (l: Loc) =>
  l.verified ? `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lon}` : null;

export const LOCATIONS: Loc[] = [
  // Verified, Plus Code F67J+Q8 (Misfah As Safil).
  { name: "Al Thail Head Office", lon: 58.2308125, lat: 23.4644375, verified: true },
  // Verified, exact coordinates from Google Plus Codes F6CR+RF (same point as the home page map).
  { name: "Misfah Central Warehouse", lon: 58.2411875, lat: 23.4720625, verified: true },
  // Verified: 23°34'42.8"N 58°22'06.1"E (supplied by management).
  { name: "Ghala", lon: 58.368361, lat: 23.578556, verified: true },
  // Verified: 24°24'27.9"N 56°31'00.7"E (supplied by management). The flagship hub is at the same point
  // (no separate coordinates supplied); it is the origin of the arcs.
  { name: "Sohar Industrial Hub", lon: 56.516861, lat: 24.40775, hub: true, verified: true },
  { name: "Madayn Sohar (Non Ferrous Division)", lon: 56.516861, lat: 24.40775, verified: true },
  // Verified: 23°16'13.9"N 58°07'23.1"E (supplied by management).
  { name: "Madayn Samail (Ferrous Division)", lon: 58.123083, lat: 23.270528, verified: true },
  // Verified: 22°50'16.8"N 57°32'48.5"E (supplied by management).
  { name: "Nizwa", lon: 57.546806, lat: 22.838000, verified: true },
  { name: "Salalah", lon: 54.09, lat: 17.02 },
  { name: "Duqm", lon: 57.71, lat: 19.67 },
  { name: "UAE · Abu Dhabi", lon: 54.38, lat: 24.45, country: "UAE" },
  { name: "UAE · Sharjah", lon: 55.39, lat: 25.35, country: "UAE" },
  { name: "UAE · Dubai", lon: 55.27, lat: 25.2, country: "UAE" },
];

const STEP_MS = 520; // one location every half second or so
const START_MS = 500;
const ARC_MS = 1100;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function PresenceMap({ title, headingId = "an-presence" }: { title: string; headingId?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [tip, setTip] = useState<{ name: string; x: number; y: number; url: string | null } | null>(null);
  const pts = useRef<{ x: number; y: number }[]>([]);
  const lit_ = useRef(0);
  const total = LOCATIONS.length;

  useEffect(() => {
    const cv = canvas.current;
    const box = wrap.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off read of a media query
    if (rm) setReduced(true);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let t0 = 0; // when the animation started; 0 = not yet in view
    let visible = false;
    let shown = 0;

    // Equirectangular with a cos(lat) correction, fitted into the canvas.
    const midLat = (M.LAT0 + M.LAT1) / 2;
    const kx = Math.cos((midLat * Math.PI) / 180);
    const spanX = (M.LON1 - M.LON0) * kx;
    const spanY = M.LAT1 - M.LAT0;
    let scale = 1;
    let ox = 0;
    let oy = 0;
    const px = (lon: number) => ox + (lon - M.LON0) * kx * scale;
    const py = (lat: number) => oy + (M.LAT1 - lat) * scale;

    const resize = () => {
      const r = box.getBoundingClientRect();
      w = Math.max(280, r.width);
      h = w * (spanY / spanX);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(w / spanX, h / spanY);
      ox = (w - spanX * scale) / 2;
      oy = (h - spanY * scale) / 2;
    };

    const hub = LOCATIONS.find((l) => l.hub)!;
    const place = () => {
      pts.current = LOCATIONS.map((l) => ({ x: px(l.lon), y: py(l.lat) }));
    };

    const draw = (now: number) => {
      const el = t0 ? now - t0 : -1;
      ctx.clearRect(0, 0, w, h);

      // Dot-matrix land.
      const dot = Math.max(1.1, M.STEP * kx * scale * 0.34);
      for (let r = 0; r < M.rows; r++) {
        const row = M.lines[r];
        for (let c = 0; c < M.cols; c++) {
          const v = row.charCodeAt(c) - 48;
          if (!v) continue;
          const lon = M.LON0 + c * M.STEP;
          const lat = M.LAT1 - r * M.STEP;
          ctx.fillStyle = v === 2 ? "rgba(150,215,140,0.5)" : "rgba(150,200,150,0.16)";
          ctx.beginPath();
          ctx.arc(px(lon), py(lat), v === 2 ? dot * 1.15 : dot, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Oman / UAE border: a light fluorescent-green line with a soft glow.
      ctx.save();
      ctx.strokeStyle = "rgba(170,255,150,0.9)";
      ctx.lineWidth = 1.6;
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(150,255,130,0.75)";
      ctx.shadowBlur = 6;
      OMAN_UAE_BORDER.forEach((line) => {
        ctx.beginPath();
        line.forEach(([lon, lat], i) => (i === 0 ? ctx.moveTo(px(lon), py(lat)) : ctx.lineTo(px(lon), py(lat))));
        ctx.stroke();
      });
      ctx.restore();

      // How many locations are lit.
      const n = rm ? total : el < 0 ? 0 : clamp(Math.floor((el - START_MS) / STEP_MS) + 1, 0, total);
      if (n !== shown) {
        shown = n;
        lit_.current = n;
        setCount(n);
      }

      const hx = px(hub.lon);
      const hy = py(hub.lat);

      // Arcs from the hub, drawn progressively as each location appears.
      LOCATIONS.forEach((loc, i) => {
        if (loc.hub || i >= n) return;
        const born = rm ? -1e9 : START_MS + i * STEP_MS;
        const k = rm ? 1 : ease(clamp((el - born) / ARC_MS));
        const x = px(loc.lon);
        const y = py(loc.lat);
        const mx = (hx + x) / 2;
        const my = (hy + y) / 2 - Math.hypot(x - hx, y - hy) * 0.28;
        ctx.strokeStyle = "rgba(120,200,110,0.55)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        const steps = 36;
        for (let s = 0; s <= steps * k; s++) {
          const u = s / steps;
          const bx = (1 - u) * (1 - u) * hx + 2 * (1 - u) * u * mx + u * u * x;
          const by = (1 - u) * (1 - u) * hy + 2 * (1 - u) * u * my + u * u * y;
          if (s === 0) ctx.moveTo(bx, by);
          else ctx.lineTo(bx, by);
        }
        ctx.stroke();
        // A small light travelling along the finished arc.
        if (!rm && k >= 1) {
          const u = ((now / 2600 + i * 0.173) % 1);
          const bx = (1 - u) * (1 - u) * hx + 2 * (1 - u) * u * mx + u * u * x;
          const by = (1 - u) * (1 - u) * hy + 2 * (1 - u) * u * my + u * u * y;
          ctx.fillStyle = "rgba(210,255,200,0.95)";
          ctx.beginPath();
          ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Location nodes.
      LOCATIONS.forEach((loc, i) => {
        if (i >= n) return;
        const born = rm ? -1e9 : START_MS + i * STEP_MS;
        const age = rm ? 9999 : el - born;
        const x = px(loc.lon);
        const y = py(loc.lat);
        const big = loc.hub ? 1.6 : 1;
        // Ring ripple on arrival, then a slow idle pulse.
        const ring = age < 900 ? age / 900 : ((now / 2200 + i * 0.37) % 1);
        ctx.strokeStyle = `rgba(110,215,100,${(1 - ring) * 0.7})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(x, y, (4 + ring * 14) * big, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = loc.hub ? "#f4d35e" : "#7be26b";
        ctx.beginPath();
        ctx.arc(x, y, (age < 300 ? 2 + (age / 300) * 1.8 : 3.8) * big * 0.9, 0, Math.PI * 2);
        ctx.fill();
      });

    };

    const loop = (now: number) => {
      raf = 0;
      if (visible && t0 === 0) t0 = now;
      draw(now);
      if (visible && !rm) raf = requestAnimationFrame(loop);
    };

    resize();
    place();
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      resize();
      place();
      draw(performance.now());
    });
    ro.observe(box);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible && !raf) raf = requestAnimationFrame(loop);
      },
      { threshold: 0.35 },
    );
    io.observe(box);

    return () => {
      io.disconnect();
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [total]);

  const lit = reduced ? total : count;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const n = reduced ? total : lit_.current;
    let best = -1;
    let bd = 16;
    pts.current.forEach((p, i) => {
      if (i >= n) return;
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    if (best < 0) setTip((t) => (t ? null : t));
    else {
      const p = pts.current[best];
      setTip((t) => (t && t.name === LOCATIONS[best].name ? t : { name: LOCATIONS[best].name, x: p.x, y: p.y, url: mapsUrl(LOCATIONS[best]) }));
    }
  };

  return (
    <section
      data-an-chapter
      aria-labelledby={headingId}
      className="pm-section"
    >
      <div className="pm-grid">
        <div className="pm-copy">
          <p className="pm-eyebrow">Reach Us</p>
          <h2 id={headingId} className="pm-title">
            {title}
          </h2>
          <p className="pm-count" aria-live="off">
            <span className="pm-num">{lit}</span>
            <span className="pm-unit">locations, and growing</span>
          </p>
          {(["Oman", "UAE"] as const).map((country) => (
            <div key={country} className="pm-group">
              <h3 className="pm-country">{country}</h3>
              <ul className="pm-list">
                {LOCATIONS.map((l, i) =>
                  (l.country ?? "Oman") !== country ? null : (
                    <li key={l.name} className={i < lit ? "is-on" : ""}>
                      {mapsUrl(l) ? (
                        <a href={mapsUrl(l)!} target="_blank" rel="noopener noreferrer" className="pm-link">
                          {l.name}
                        </a>
                      ) : (
                        l.name.replace(/^UAE · /, "")
                      )}
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
        <div ref={wrap} className="pm-map" onPointerMove={onMove} onPointerLeave={() => setTip(null)}
          onClick={() => {
            if (tip?.url) window.open(tip.url, "_blank", "noopener,noreferrer");
          }}
          style={{ cursor: tip?.url ? "pointer" : undefined }}
        >
          <canvas ref={canvas} aria-hidden className="pm-canvas" />
          {tip ? (
            <div className="pm-tip" style={{ left: tip.x, top: tip.y }}>
              {tip.name}
              {tip.url ? <span className="pm-tip-hint"> · open in Google Maps</span> : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
