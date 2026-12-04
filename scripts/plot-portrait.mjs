// Plots the Fig. 1 cutout as one continuous pen-plotter line: a ridgeline drawing whose passes
// are lifted by the photo's brightness (white ink on blue stock).
// Run: node scripts/plot-portrait.mjs  → app/plot/portrait.json
import sharp from "sharp";
import fs from "node:fs";

const W = 560; // plot width in viewBox units; height follows the photo

// Softened first, so the shirt's weave does not read as noise; features survive as relief.
const src = sharp("public/fig1-portrait.png").resize({ width: W });
const lum = await src.clone().flatten({ background: "#000" }).greyscale().clahe({ width: 70, height: 70, maxSlope: 3 }).blur(0.9).raw().toBuffer({ resolveWithObject: true });
const alpha = await src.clone().extractChannel(3).raw().toBuffer();
const H = lum.info.height;
const px = (x, y) => {
  const i = Math.min(H - 1, Math.max(0, Math.round(y))) * W + Math.min(W - 1, Math.max(0, Math.round(x)));
  return { l: lum.data[i] / 255, a: alpha[i] / 255 };
};

// Stretch brightness over the subject only (2nd–98th percentile), so the face reads at full range.
const ls = [];
for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { const p = px(x, y); if (p.a > 0.5) ls.push(p.l); }
ls.sort((a, b) => a - b);
const lo = ls[Math.floor(ls.length * 0.02)], hi = ls[Math.floor(ls.length * 0.98)];
const tone = (l) => Math.pow(Math.min(1, Math.max(0, (l - lo) / (hi - lo))), 1.7);

const r1 = (n) => Math.round(n * 10) / 10;

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// Ridgeline: passes run left-right-left across the silhouette; brightness lifts the pen,
// so the face reads as relief. Pass ends join along the silhouette edge, so it stays one line.
const ROW = 5.6, LIFT = 12, SAMPLE = 1.5;
const tone2 = (x, y) => {
  // a little blur across the pass, so one pass stands for the band it covers
  let t = 0;
  for (const o of [-ROW / 3, 0, ROW / 3]) t += tone(px(x, y + o).l);
  return t / 3;
};
// Spans of every pass; the plot stops at the last full-width pass across the forearms, so it never
// trails off into the shrinking loops of the elbows at the very bottom.
const spans = [];
for (let y = ROW; y < H; y += ROW) {
  let x0 = -1, x1 = -1;
  for (let x = 0; x < W; x++) if (px(x, y).a > 0.5) { if (x0 < 0) x0 = x; x1 = x; }
  spans.push([y, x0, x1]);
}
const widest = Math.max(...spans.map(([, a, b]) => b - a));
let last = spans.length - 1;
while (last > 0 && spans[last][2] - spans[last][1] < widest * 0.9) last--;

// The last pass runs right to left, so the pen steps off the portrait on its inner side, toward the page.
const kept = spans.slice(0, last + 1).filter(([, x0, x1]) => x0 >= 0 && x1 - x0 >= 6);
const P = [];
let dir = kept.length % 2 ? -1 : 1, rows = 0;
for (const [y, x0, x1] of kept) {
  const row = [];
  for (let x = x0; x <= x1; x += SAMPLE) {
    const inside = px(x, y).a > 0.5;
    row.push([x, y - (inside ? LIFT * tone2(x, y) : 0)]);
  }
  if (dir < 0) row.reverse();
  P.push(...row);
  rows++;
  dir = -dir;
}

// Douglas-Peucker: drop points the eye cannot see, to keep the page light.
function simplify(pts, eps) {
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let md = 0, mi = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const L = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / L;
      if (d > md) { md = d; mi = i; }
    }
    if (md > eps) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const Q = simplify(P, 0.3);

let d = `M${r1(Q[0][0])} ${r1(Q[0][1])}`, length = 0;
for (let i = 1; i < Q.length; i++) {
  d += `l${r1(Q[i][0] - Q[i - 1][0])} ${r1(Q[i][1] - Q[i - 1][1])}`;
  length += dist(Q[i], Q[i - 1]);
}
const end = Q.at(-1).map(r1);
// Crop the sheet to the drawing: the last pass sits just above the bottom edge.
const bottom = Math.ceil(Math.max(...Q.map((q) => q[1])) + 4);
const out = { w: W, h: bottom, d, passes: rows, points: Q.length, length: Math.round(length), end };
fs.mkdirSync("app/plot", { recursive: true });
fs.writeFileSync("app/plot/portrait.json", JSON.stringify(out));
console.log({ w: W, h: bottom, passes: rows, points: Q.length, length: out.length, end, bytes: d.length });
