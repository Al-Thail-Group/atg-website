// Splits public/brand/atg-logo-source.png into two transparent layers for the brand loader:
//   atg-outer.webp  zigzag edge (the ring)
//   atg-inner.webp  circular text + thin inner ring + ATG monogram (the disc)
// Usage: npm run logo:split -- [--split 69.5]   (split = percent of the half-width, 68.5 to 71)
import sharp from "sharp";
import { statSync } from "node:fs";

const SIZE = 512;
const HALF = SIZE / 2;
const FEATHER = 0.5; // px of edge softening, so the circle edges are not jagged
const flag = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? Number(process.argv[i + 1]) : fallback;
};
const split = flag("--split", 86.5);
// The artwork's inner ring is not exactly centred on the canvas (fitted centre, in 512px units),
// so the cut is centred on the ring, not on the canvas. Override with --cx / --cy if the art changes.
const CX = flag("--cx", 256);
const CY = flag("--cy", 256);
if (!Number.isFinite(split) || split < 50 || split > 90) throw new Error("--split must be a percent between 50 and 90");

const src = "public/brand/atg-logo-source.png";
const r = (split / 100) * HALF;

const svg = (body) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">${body}</svg>`);
// Both masks are blurred by the same amount, so at the seam outer alpha + inner alpha stays about 1.
const mask = (body) => sharp(svg(body)).blur(FEATHER).png().toBuffer();

// The artwork's zigzag edge is not perfectly round (peaks vary about +-1.5% with angle), which shows as a
// wobble when the ring spins. Remap the ring radially so its peak envelope is a true circle.
async function roundOut(png) {
  const { data, info } = await sharp(png).raw().toBuffer({ resolveWithObject: true });
  const W = info.width;
  const alpha = (x, y) => (x < 0 || y < 0 || x >= W || y >= W ? 0 : data[(Math.round(y) * W + Math.round(x)) * 4 + 3]);
  const rayMax = (deg) => {
    const t = (deg * Math.PI) / 180;
    let m = 0;
    for (let r = 180; r < HALF + 6; r += 0.25) if (alpha(CX + r * Math.cos(t), CY + r * Math.sin(t)) > 128) m = r;
    return m;
  };
  const N = 360;
  const peak = Array.from({ length: N }, (_, a) => {
    let m = 0;
    for (let k = -6; k <= 6; k += 0.5) m = Math.max(m, rayMax(a + k));
    return m;
  });
  const win = 12; // degrees of smoothing, wide enough to follow the shape but not single teeth
  const env = peak.map((_, a) => {
    let sum = 0;
    for (let k = -win; k <= win; k++) sum += peak[(a + k + N) % N];
    return sum / (2 * win + 1);
  });
  const target = env.reduce((p, v) => p + v, 0) / N;
  const out = Buffer.alloc(data.length);
  for (let y = 0; y < W; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - CX, dy = y - CY;
      const r = Math.hypot(dx, dy);
      let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (ang < 0) ang += 360;
      const i0 = Math.floor(ang) % N, i1 = (i0 + 1) % N, f = ang - Math.floor(ang);
      const k = (env[i0] * (1 - f) + env[i1] * f) / target;
      const sx = CX + dx * k, sy = CY + dy * k;
      const x0 = Math.floor(sx), y0 = Math.floor(sy);
      if (x0 < 0 || y0 < 0 || x0 >= W - 1 || y0 >= W - 1) continue;
      const fx = sx - x0, fy = sy - y0;
      const w = [(1 - fx) * (1 - fy), fx * (1 - fy), (1 - fx) * fy, fx * fy];
      const idx = [y0 * W + x0, y0 * W + x0 + 1, (y0 + 1) * W + x0, (y0 + 1) * W + x0 + 1];
      let a = 0, rr = 0, gg = 0, bb = 0;
      for (let j = 0; j < 4; j++) {
        const o = idx[j] * 4, aj = data[o + 3] * w[j];
        a += aj; rr += data[o] * aj; gg += data[o + 1] * aj; bb += data[o + 2] * aj;
      }
      const o = (y * W + x) * 4;
      if (a > 0) { out[o] = rr / a; out[o + 1] = gg / a; out[o + 2] = bb / a; out[o + 3] = a; }
    }
  }
  console.log("outer ring peak radius " + target.toFixed(1) + "px, was " + Math.min(...env).toFixed(1) + " to " + Math.max(...env).toFixed(1));
  return sharp(out, { raw: { width: W, height: W, channels: 4 } }).png().toBuffer();
}

const innerMask = await mask(`<circle cx="${CX}" cy="${CY}" r="${r}" fill="#fff"/>`);
const disc = (cx, cy, rad) => `M${cx - rad} ${cy} a${rad} ${rad} 0 1 0 ${2 * rad} 0 a${rad} ${rad} 0 1 0 ${-2 * rad} 0 Z`;
const outerMask = await mask(`<path fill="#fff" fill-rule="evenodd" d="${disc(HALF, HALF, HALF)} ${disc(CX, CY, r)}"/>`);

const base = await sharp(src).resize(SIZE, SIZE, { fit: "cover" }).ensureAlpha().png().toBuffer();

for (const [name, m] of [
  ["outer", outerMask],
  ["inner", innerMask],
]) {
  const out = `public/brand/atg-${name}.webp`;
  let layer = await sharp(base)
    .composite([{ input: m, blend: "dest-in" }])
    .png()
    .toBuffer();
  if (name === "outer") layer = await roundOut(layer);
  await sharp(layer)
    .webp({ quality: 64, alphaQuality: 80, effort: 6 }) // tuned so both layers together stay under 80 KB
    .toFile(out);
  console.log(`${out}  ${(statSync(out).size / 1024).toFixed(1)} KB`);
}
console.log(`split = ${split}% of half-width`);
