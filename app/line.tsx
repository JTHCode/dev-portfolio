"use client";

import { useEffect, useRef, useState } from "react";
import { CAP, CAP_SIZE } from "./plot/cap";
import { HAND, HAND_SIZE } from "./plot/hand";

/**
 * The page's one pen line. It starts where the plotted portrait ends ([data-line-start]) and visits every
 * [data-line] element in document order:
 *   data-line="wrap"  runs across the top, down the right side and back along the bottom of the element
 *   data-line="pass"  goes through the element's left-centre point and ticks toward it
 *   data-line="hand"  draws the waving hand into the element's square box: in at its top right, out at its wrist
 *   data-line="cap"   draws the graduation cap the same way: in at its top right, out under it heading left
 *   data-line="end"   finishes along the baseline of the element's .addr (or the element)
 * data-line-lifted on an element draws its leg dashed (an archived project: the pen lifted).
 * Scrolling advances the pen; the leg it is drawing now is orange.
 */

// span: the leg's [top, bottom] scroll range, drawn evenly across it. The hand's strokes run up and down, so
// reading its own y would draw the whole hand at once.
type Leg = { d: string; lifted: boolean; span?: [number, number] };

// glyphs drawn into a square box: the path's numbers and the box size they are in
const GLYPHS: Record<string, [number[], number]> = {
  hand: [HAND.match(/-?[\d.]+/g)!.map(Number), HAND_SIZE],
  cap: [CAP.match(/-?[\d.]+/g)!.map(Number), CAP_SIZE],
};

const PAD = 18;

function build(main: HTMLElement): { legs: Leg[]; full: string } | null {
  const start = main.querySelector<HTMLElement>("[data-line-start]");
  if (!start) return null;
  const mr = main.getBoundingClientRect();
  const at = (r: DOMRect) => ({ l: r.left - mr.left, t: r.top - mr.top, r: r.right - mr.left, b: r.bottom - mr.top });
  const s = at(start.getBoundingClientRect());
  let x = s.l,
    y = s.t;
  const W = main.clientWidth;
  // the direction the pen is moving in; a leg that ends sideways (the hand's wrist) sets it for the next curve
  let hx = 0,
    hy = 1;
  // Vertical S-curve from the pen to (x2, y2).
  const to = (x2: number, y2: number) => {
    const k = Math.max(40, (y2 - y) * 0.5);
    const k1 = hy === 1 ? k : Math.min(k, 48);
    const c = `C${x + hx * k1} ${y + hy * k1} ${x2} ${y2 - k} ${x2} ${y2}`;
    hx = 0;
    hy = 1;
    x = x2;
    y = y2;
    return c;
  };
  // Narrow screens have no gutters, so the pen steps out to the left margin and travels down it.
  const narrow = W < 720,
    G = 6;
  const down = (y2: number) => {
    let c = "";
    if (Math.abs(x - G) > 1) c += to(G, y + 48);
    if (y2 > y) {
      c += `V${y2}`;
      y = y2;
    }
    return c;
  };
  const legs: Leg[] = [];
  let d = `M${x} ${y}`;
  for (const el of main.querySelectorAll<HTMLElement>("[data-line]")) {
    if (!el.offsetParent || el.closest("[hidden]")) continue; // hidden (a folded project's inside)
    const kind = el.dataset.line;
    let span: Leg["span"];
    const b = at(el.getBoundingClientRect());
    const pad = Math.min(PAD, b.l - 4, W - b.r - 4);
    const L = b.l - pad,
      R = b.r + pad,
      T = b.t - pad,
      B = b.b + pad,
      rr = 14;
    if (kind === "wrap") {
      d += narrow ? `${down(T - rr)}Q${G} ${T} ${G + rr} ${T}` : to(L + 40, T);
      d += `H${R - rr}Q${R} ${T} ${R} ${T + rr}V${B - rr}Q${R} ${B} ${R - rr} ${B}H${narrow ? G : L}`;
      x = narrow ? G : L;
      y = B;
    } else if (kind! in GLYPHS) {
      const [n, size] = GLYPHS[kind!],
        s = (b.r - b.l) / size;
      const X = (i: number) => b.l + n[i] * s,
        Y = (i: number) => b.t + n[i + 1] * s;
      // arrive along the hand's first stroke, so the line flows into it without a corner
      const tx = n[2] - n[0],
        ty = n[3] - n[1],
        tl = Math.hypot(tx, ty);
      // drop straight down the margin first, then swing in just above the hand, clear of the text above it
      const pre = b.t - 40;
      if (pre - y > 40) {
        d += `V${pre}`;
        y = pre;
      }
      const k = Math.min(80, Math.max(30, (Y(0) - y) * 0.5));
      d += `C${x + hx * 48} ${y + Math.max(40, (Y(0) - y) * 0.5) * hy} ${X(0) - (tx / tl) * k} ${Y(0) - (ty / tl) * k} ${X(0)} ${Y(0)}`;
      // the approach is its own leg, read by its real y; only the hand itself is spread across its span
      legs.push({ d, lifted: el.hasAttribute("data-line-lifted") });
      d = `M${X(0)} ${Y(0)}`;
      span = [Y(0), 0];
      for (let i = 2; i < n.length; i += 6) d += `C${X(i)} ${Y(i)} ${X(i + 2)} ${Y(i + 2)} ${X(i + 4)} ${Y(i + 4)}`;
      const e = n.length - 2;
      const ex = n[e] - n[e - 2],
        ey = n[e + 1] - n[e - 1],
        el2 = Math.hypot(ex, ey);
      x = X(e);
      y = Y(e);
      span[1] = y;
      hx = ex / el2;
      hy = ey / el2;
    } else if (kind === "pass") {
      // just left of the label, with a short out-and-back tick pointing at it
      const cy = (b.t + b.b) / 2;
      d += narrow ? down(cy) : to(b.l - 22, cy);
      d += `h14h-14`;
    } else {
      // "end": the pen arrives under the address and runs along its baseline
      const t = at((el.querySelector(".addr") ?? el).getBoundingClientRect());
      const base = t.b + 6;
      d += narrow ? `${down(base - rr)}Q${G} ${base} ${G + rr} ${base}` : to(t.l - 30, base);
      d += `H${t.r}`;
      x = t.r;
      y = base;
    }
    legs.push({ d, lifted: el.hasAttribute("data-line-lifted"), span });
    d = `M${x} ${y}`;
  }
  return { legs, full: legs.map((l, i) => (i ? l.d.replace(/^M-?[\d.]+ -?[\d.]+/, "") : l.d)).join("") };
}

export function Route() {
  const svg = useRef<SVGSVGElement>(null);
  const [geo, setGeo] = useState<{ legs: Leg[]; full: string; h: number } | null>(null);
  const armed = useRef(false);

  // Lay the route out from the live page, and again whenever the page reflows (fonts, resizes, a project opening).
  useEffect(() => {
    const main = svg.current!.parentElement!;
    let raf = 0;
    const lay = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const g = build(main);
        if (g) setGeo({ ...g, h: main.offsetHeight /* not scrollHeight: that counts this svg, so the page could never shrink after a project folds */ });
      });
    };
    const ro = new ResizeObserver(lay);
    ro.observe(main);
    lay();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Scroll draws the line down to just above the middle of the screen (45% down).
  useEffect(() => {
    if (!geo) return;
    const el = svg.current!;
    const full = el.querySelector<SVGPathElement>(".route-full")!;
    const active = el.querySelector<SVGPathElement>(".route-active")!;
    const nib = el.querySelector<SVGCircleElement>(".route-nib")!;
    const legs = [...el.querySelectorAll<SVGPathElement>(".route-leg")];
    const total = full.getTotalLength();
    const lens = legs.map((p) => p.getTotalLength());
    const starts = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0));
    // Point at a length along the route, read from its short leg: getPointAtLength walks the path from its
    // start, so asking the full route hundreds of times stalled the portrait's draw-on for ~300ms.
    const legAt = (len: number) => {
      let j = 0;
      while (j < legs.length - 1 && starts[j + 1] <= len) j++;
      return j;
    };
    const pointAt = (len: number) => {
      const j = legAt(len);
      return legs[j].getPointAtLength(Math.min(lens[j], len - starts[j]));
    };
    // y → length lookup; the route only ever runs downhill between wraps, so the first sample past y is right.
    // A leg with a span (the hand) counts as running evenly downhill across it.
    const N = Math.max(200, Math.round(total / 12));
    const ys = Array.from({ length: N + 1 }, (_, i) => {
      const len = (total * i) / N,
        j = legAt(len),
        sp = geo.legs[j].span;
      return sp ? sp[0] + ((sp[1] - sp[0]) * Math.min(1, (len - starts[j]) / lens[j])) : pointAt(len).y;
    });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LEG = 520;

    const draw = (len: number) => {
      legs.forEach((p, i) => {
        const v = Math.max(0, Math.min(lens[i], len - starts[i]));
        if (p.dataset.lifted) {
          // dashed pen, revealed dash by dash
          const n = Math.floor(v / 14);
          p.style.strokeDasharray = n ? `${"7 7 ".repeat(n)}${v - n * 14} ${lens[i]}` : `0 ${lens[i]}`;
        } else p.style.strokeDasharray = `${v} ${lens[i]}`;
      });
      active.style.strokeDasharray = `${Math.min(LEG, len)} ${total}`;
      active.style.strokeDashoffset = `${-Math.max(0, len - LEG)}`;
      const pt = pointAt(len);
      nib.setAttribute("cx", String(pt.x));
      nib.setAttribute("cy", String(pt.y));
      nib.style.opacity = len > 0 ? "1" : "0"; // at the end it stays: the pen resting on the paper
    };

    if (still) {
      draw(total);
      active.style.display = "none";
      return;
    }
    active.style.display = "";
    // Once the portrait has finished plotting (first layout only), the pen steps off it and waits just above the
    // page's first fold. Measured from the page top, not the current scroll, or a relayout mid-page would pin it there.
    const arm = setTimeout(
      () => {
        armed.current = true;
        onScroll();
      },
      armed.current ? 0 : 3700,
    );
    // length at the first sample at or below page-y v (total when none)
    const lenAtY = (v: number) => {
      const i = ys.findIndex((y) => y >= v);
      return i < 0 ? total : (total * i) / N;
    };
    // The pen eases toward its target on a critically damped spring (no overshoot), but is held inside the
    // middle band of the screen so a fast scroll never leaves it behind out of view.
    const SMOOTH = 0.22,
      BAND = 0.14;
    let cur = -1,
      vel = 0,
      last = 0,
      raf = 0;
    const tick = (now: number) => {
      const top = el.getBoundingClientRect().top;
      // at the very bottom of the page the pen finishes, even if the end sits high on a tall screen
      const done = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const stub = armed.current ? lenAtY(innerHeight - 28 - (top + scrollY)) : 0;
      const target = done ? total : Math.max(stub, lenAtY(innerHeight * 0.45 - top));
      if (cur < 0) cur = target; // first paint: start where the page already is
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      // Unity-style SmoothDamp
      const w = 2 / SMOOTH,
        x = w * dt,
        e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x),
        c = cur - target,
        t = (vel + w * c) * dt;
      vel = (vel - w * t) * e;
      let next = target + (c + t) * e;
      // Speed carried in from the band can fling the pen past where the scroll put it: never let it cross.
      if (c * (next - target) < 0) {
        next = target;
        vel = 0;
      }
      const lo = Math.min(target, lenAtY(innerHeight * BAND - top)),
        hi = Math.max(target, lenAtY(innerHeight * (1 - BAND) - top));
      if (next < lo || next > hi) {
        next = Math.min(hi, Math.max(lo, next));
        // carry the band's speed so the release stays smooth, but no faster than the spring would go from here
        const cap = Math.abs(target - next) * w;
        if (dt) vel = Math.max(-cap, Math.min(cap, (next - cur) / dt));
      }
      cur = next;
      draw(cur);
      if (Math.abs(target - cur) < 0.5 && Math.abs(vel) < 1) {
        cur = target;
        vel = 0;
        last = 0;
        draw(cur);
        raf = 0;
      } else raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      clearTimeout(arm);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [geo]);

  return (
    <svg ref={svg} className="route" aria-hidden="true" height={geo?.h ?? 0}>
      {geo && (
        <>
          <path className="route-full" d={geo.full} />
          {geo.legs.map((l, i) => (
            <path key={i} className="route-leg" d={l.d} data-lifted={l.lifted || undefined} />
          ))}
          <path className="route-active" d={geo.full} />
          <circle className="route-nib" r="5" />
        </>
      )}
    </svg>
  );
}
