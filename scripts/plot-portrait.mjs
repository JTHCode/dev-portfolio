// Fits the hand-traced one-line portrait (scripts/portrait-outline.svg: one path, absolute M/C/L only)
// to a 560-wide sheet cropped to the drawing, for the hero's draw-on animation.
// Run: node scripts/plot-portrait.mjs  → app/plot/portrait.json
import fs from "node:fs";

const W = 560, PAD = 4;
const svg = fs.readFileSync("scripts/portrait-outline.svg", "utf8");
const src = svg.match(/\sd="([^"]+)"/)[1];
const nums = src.match(/-?[\d.]+/g).map(Number);
if (!/^\s*M/.test(src) || /[a-z]/.test(src.replace(/e-?\d/g, "")) || nums.length % 2) throw new Error("expected one absolute path");

const xs = nums.filter((_, i) => i % 2 === 0), ys = nums.filter((_, i) => i % 2);
const x0 = Math.min(...xs), y0 = Math.min(...ys);
const k = (W - 2 * PAD) / (Math.max(...xs) - x0);
const r1 = (n) => Math.round(n * 10) / 10;
let i = 0;
// coordinates alternate x, y, so the i-th number is an x when i is even
const d = src.replace(/-?[\d.]+/g, (n) => String(r1((Number(n) - (i++ % 2 ? y0 : x0)) * k + PAD))).replace(/\s+/g, " ").trim();

const h = Math.ceil((Math.max(...ys) - y0) * k + 2 * PAD);
const end = [nums.at(-2), nums.at(-1)].map((n, j) => r1((n - (j ? y0 : x0)) * k + PAD));
fs.writeFileSync("app/plot/portrait.json", JSON.stringify({ w: W, h, d, end }));
console.log({ w: W, h, end, bytes: d.length });
