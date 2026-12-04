"use client";

import Image, { type StaticImageData } from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Callout } from "../lib/content";

// One lit callout per plate: shared by the dots/leaders on the figure and the lettered key beside it.
const Lit = createContext<{ active: number | null; set: (i: number | null) => void }>({ active: null, set: () => {} });

export function KeyScope({ children }: { children: ReactNode }) {
  const [active, set] = useState<number | null>(null);
  return <Lit.Provider value={{ active, set }}>{children}</Lit.Provider>;
}

const letter = (i: number) => String.fromCharCode(97 + i);

function useLight(i: number) {
  const { active, set } = useContext(Lit);
  return {
    "data-active": active === i || undefined,
    "data-dim": (active !== null && active !== i) || undefined, // the rest step back so the lit one reads
    onMouseEnter: () => set(i),
    onMouseLeave: () => set(null),
    onFocus: () => set(i),
    onBlur: () => set(null),
    onClick: () => set(i), // touch: a tap lights it; tapping elsewhere blurs it
  };
}

type Side = "left" | "right";

export function Specimen({
  img,
  alt,
  callouts,
  side = "left",
  fullTerms = false,
  priority,
  sizes,
  caption,
  lettered = false,
  className = "",
  vtName,
}: {
  img: StaticImageData | { src: string; width: number; height: number };
  alt: string;
  callouts: Callout[];
  side?: Side;
  fullTerms?: boolean;
  priority?: boolean;
  sizes: string;
  caption?: string;
  /** Dense diagrams: letters sit in the dots and a key below reads them, so no leaders cross the drawing. */
  lettered?: boolean;
  className?: string;
  /** view-transition-name, so the figure morphs between a folded and an open plate. */
  vtName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [draw, setDraw] = useState<"armed" | "drawn" | undefined>();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setDraw("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        requestAnimationFrame(() => setDraw("drawn"));
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      className={`specimen ${lettered ? "lettered " : ""}${className}`}
      data-side={side}
      data-draw={draw}
      style={vtName ? { viewTransitionName: vtName } : undefined}
    >
      <Image
        src={img}
        alt={alt}
        width={img.width}
        height={img.height}
        sizes={sizes}
        priority={priority}
        unoptimized={typeof img.src === "string" && img.src.endsWith(".svg")}
      />
      {/* sized to the image, not the figure, so dot percentages ignore the caption */}
      <div className="marks" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
        {callouts.map((c, i) => c.at && <Mark key={i} c={c} i={i} side={side} full={fullTerms} />)}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Mark({ c, i, side, full }: { c: Callout; i: number; side: Side; full: boolean }) {
  const light = useLight(i);
  const [x, y] = c.at!;
  return (
    <div className="mark" style={{ "--x": x, "--y": y, "--i": i } as CSSProperties} {...light}>
      <svg className="leader" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden="true">
        <line className="halo" x1="0" y1="1" x2="100" y2="1" vectorEffect="non-scaling-stroke" />
        <line className="ink" x1="0" y1="1" x2="100" y2="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="dot" aria-hidden="true">
        <span>{letter(i)}</span>
      </span>
      {/* Fig. 1 terms are the only copy of these facts on wide screens, so screen readers keep them. */}
      <p className="term" aria-hidden={full ? undefined : true}>
        <span className="term-label">
          <i>{letter(i)}.</i> {c.label}
        </span>
        {full && <span className="term-text">{c.text}</span>}
      </p>
    </div>
  );
}

export function Key({ callouts, className = "" }: { callouts: Callout[]; className?: string }) {
  return (
    <ol className={`key ${className}`}>
      {callouts.map((c, i) => (
        <KeyItem key={i} c={c} i={i} />
      ))}
    </ol>
  );
}

function KeyItem({ c, i }: { c: Callout; i: number }) {
  const light = useLight(i);
  return (
    <li {...light}>
      <i className="key-letter">{letter(i)}.</i>
      <span>
        <b>{c.label}.</b> {c.text}
      </span>
    </li>
  );
}

// Slim bar that appears once Fig. 1 has scrolled away and names the plate in view.
export function RunningBar({ plates }: { plates: { id: string; n: string; title: string }[] }) {
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState(plates[0]?.id);

  useEffect(() => {
    const hero = document.getElementById("fig-1");
    const heroIo = new IntersectionObserver(([e]) => setShown(!e.isIntersecting));
    if (hero) heroIo.observe(hero);
    // A plate is current once it crosses the upper third of the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    plates.forEach((p) => {
      const el = document.getElementById(p.id);
      if (el) io.observe(el);
    });
    return () => {
      heroIo.disconnect();
      io.disconnect();
    };
  }, [plates]);

  const now = plates.find((p) => p.id === current);
  return (
    <nav className="running-bar" aria-label="Plates" data-shown={shown || undefined} inert={!shown}>
      <a className="rb-mark" href="#fig-1" aria-label="Back to Fig. 1">
        JH
      </a>
      <p className="rb-now" aria-live="polite">
        {now && (
          <>
            <span className="rb-n">Plate {now.n}</span> {now.title}
          </>
        )}
      </p>
      <ol className="rb-list">
        {plates.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`} aria-current={p.id === current ? "location" : undefined}>
              <span className="rb-n">{p.n}</span> {p.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const ADDRESS = "JTHGraphics@gmail.com";

// Shows the address and copies it, for visitors whose mail link opens the wrong app.
export function CopyAddress() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setState("copied");
    } catch {
      setState("failed");
    }
  };
  return (
    <span className="copy-address">
      <span className="addr">{ADDRESS}</span>
      <button type="button" onClick={copy}>
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span className="copy-status" role="status">
        {state === "copied"
          ? "Address copied."
          : state === "failed"
            ? "Copying didn't work here; select the address to copy it."
            : ""}
      </span>
    </span>
  );
}

// ---------- folding project plates ----------

const Plate = createContext<{ id: string; open: boolean; toggle: () => void; reveal: () => void }>({
  id: "",
  open: false,
  toggle: () => {},
  reveal: () => {},
});

const rm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A project plate that starts folded (cover, label, outcome) and opens to the full plate.
 * The change runs as a view transition: the cover, outcome and fold control morph to their new
 * places, the plates below slide, and the opened content unrolls from the fold line.
 */
export function FoldingPlate({ id, flip, children }: { id: string; flip: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const toggle = () => {
    const el = ref.current!;
    const next = !open;
    const html = document.documentElement;
    // Folding from below the plate's head jumps the page back up, so there is no shared view to morph across.
    const far = !next && el.getBoundingClientRect().top < 0;
    // Fold line: the folded plate's bottom edge in the viewport, where the opened content unrolls from.
    const foldLine = () => html.style.setProperty("--fold-y", `${Math.max(0, el.getBoundingClientRect().bottom)}px`);
    const apply = () => {
      flushSync(() => setOpen(next));
      if (next) return;
      if (far) el.scrollIntoView({ block: "start", behavior: "instant" });
      foldLine();
      // The foot control has just been hidden; keep focus on the one that remains.
      el.querySelector<HTMLElement>(".plate-toggle:not(.at-foot) button")?.focus({ preventScroll: true });
    };

    if (typeof document.startViewTransition !== "function" || rm()) return apply();

    if (next) foldLine();
    // Everything after this plate slides as one piece instead of cross-fading.
    const after = far
      ? []
      : [...document.querySelectorAll<HTMLElement>(".plate, .colophon")].filter(
          (p) => p.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING,
        );
    after.forEach((p, i) => (p.style.viewTransitionName = `after-${i}`));
    html.dataset.plateMotion = next ? "open" : far ? "fold-far" : "fold";
    const t = document.startViewTransition(apply);
    t.finished.finally(() => {
      after.forEach((p) => (p.style.viewTransitionName = ""));
      delete html.dataset.plateMotion;
    });
  };

  return (
    <Plate.Provider value={{ id, open, toggle, reveal: () => setOpen(true) }}>
      <section
        ref={ref}
        className="plate project"
        id={id}
        data-flip={flip || undefined}
        data-open={open || undefined}
        aria-labelledby={`${id}-title`}
      >
        {children}
      </section>
    </Plate.Provider>
  );
}

export function PlateToggle({ inventory, foot = false }: { inventory?: string; foot?: boolean }) {
  const { id, open, toggle } = useContext(Plate);
  return (
    <div
      className={`plate-toggle${foot ? " at-foot" : ""}`}
      style={foot ? undefined : { viewTransitionName: `toggle-${id}` }}
    >
      <button type="button" aria-expanded={open} aria-controls={`${id}-more`} onClick={toggle}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8h12" />
          <path className="v" d="M8 2v12" />
        </svg>
        {open ? "Fold the plate" : "Open the full plate"}
      </button>
      {inventory && !open && <p className="inventory">{inventory}</p>}
    </div>
  );
}

// The rest of the plate. Folded, it is hidden but still found by the browser's find-in-page, which opens it.
export function PlateMore({ children }: { children: ReactNode }) {
  const { id, open, reveal } = useContext(Plate);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (open) return;
    el.setAttribute("hidden", "until-found");
    el.addEventListener("beforematch", reveal);
    return () => el.removeEventListener("beforematch", reveal);
  });
  return (
    <div ref={ref} id={`${id}-more`} className="plate-more" hidden={!open}>
      {children}
    </div>
  );
}
