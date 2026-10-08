// Splits public/brand/atg-logo-source.png into two transparent layers for the brand loader:
//   atg-outer.webp  zigzag edge + circular text (the ring)
//   atg-inner.webp  thin inner ring + ATG monogram (the disc)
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
const split = flag("--split", 69.5);
// The artwork's inner ring is not exactly centred on the canvas (fitted centre, in 512px units),
// so the cut is centred on the ring, not on the canvas. Override with --cx / --cy if the art changes.
const CX = flag("--cx", 256.2);
const CY = flag("--cy", 258.8);
if (!Number.isFinite(split) || split < 50 || split > 90) throw new Error("--split must be a percent between 50 and 90");

const src = "public/brand/atg-logo-source.png";
const r = (split / 100) * HALF;

const svg = (body) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">${body}</svg>`);
// Both masks are blurred by the same amount, so at the seam outer alpha + inner alpha stays about 1.
const mask = (body) => sharp(svg(body)).blur(FEATHER).png().toBuffer();

const innerMask = await mask(`<circle cx="${CX}" cy="${CY}" r="${r}" fill="#fff"/>`);
const disc = (cx, cy, rad) => `M${cx - rad} ${cy} a${rad} ${rad} 0 1 0 ${2 * rad} 0 a${rad} ${rad} 0 1 0 ${-2 * rad} 0 Z`;
const outerMask = await mask(`<path fill="#fff" fill-rule="evenodd" d="${disc(HALF, HALF, HALF)} ${disc(CX, CY, r)}"/>`);

const base = await sharp(src).resize(SIZE, SIZE, { fit: "cover" }).ensureAlpha().png().toBuffer();

for (const [name, m] of [
  ["outer", outerMask],
  ["inner", innerMask],
]) {
  const out = `public/brand/atg-${name}.webp`;
  await sharp(base)
    .composite([{ input: m, blend: "dest-in" }])
    .webp({ quality: 64, alphaQuality: 80, effort: 6 }) // tuned so both layers together stay under 80 KB
    .toFile(out);
  console.log(`${out}  ${(statSync(out).size / 1024).toFixed(1)} KB`);
}
console.log(`split = ${split}% of half-width`);
