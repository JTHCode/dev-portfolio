"use client";

import Image, { type StaticImageData } from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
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
  numbered = false,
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
  /** The drawing carries its own numbered steps: no dots on it, and the key reads the drawing's numbers. */
  numbered?: boolean;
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
      className={`specimen ${className}`}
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
        {!numbered && callouts.map((c, i) => c.at && <Mark key={i} c={c} i={i} side={side} full={fullTerms} />)}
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

export function Key({ callouts, numbered = false, className = "" }: { callouts: Callout[]; numbered?: boolean; className?: string }) {
  return (
    <ol className={`key ${className}`}>
      {callouts.map((c, i) => (
        <KeyItem key={i} c={c} i={i} numbered={numbered} />
      ))}
    </ol>
  );
}

function KeyItem({ c, i, numbered }: { c: Callout; i: number; numbered: boolean }) {
  const light = useLight(i);
  return (
    <li {...light}>
      <i className="key-letter">{numbered ? i + 1 : letter(i)}</i>
      <span>
        <b>{c.label}.</b> {c.text}
      </span>
    </li>
  );
}

// Slim bar that appears once the portrait has scrolled away and names the section in view.
export function RunningBar({ plates }: { plates: { id: string; title: string }[] }) {
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState(plates[0]?.id);

  useEffect(() => {
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(([e]) => setShown(!e.isIntersecting));
    if (hero) heroIo.observe(hero);
    // A section is current once it crosses the upper third of the screen.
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

  // Phones hide the section list; the current section's name becomes the button that opens it.
  const [narrow, setNarrow] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 720px)");
    const sync = () => {
      setNarrow(mq.matches);
      setOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!shown) setOpen(false);
  }, [shown]);

  const now = plates.find((p) => p.id === current);
  return (
    <nav
      className="running-bar"
      aria-label="Sections"
      data-shown={shown || undefined}
      data-open={open || undefined}
      inert={!shown}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <a className="rb-mark" href="#top" aria-label="Back to the top">
        JH
      </a>
      <p className="rb-now" aria-live="polite">
        {narrow ? (
          <button type="button" aria-expanded={open} aria-controls="rb-list" onClick={() => setOpen(!open)}>
            {now?.title}
            <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true">
              <path d="M1 6h17M13 1l5 5-5 5" />
            </svg>
          </button>
        ) : (
          now?.title
        )}
      </p>
      <ol className="rb-list" id="rb-list" onClick={() => setOpen(false)}>
        {plates.map((p) => (
          <li key={p.id}>
            <a href={`#${p.id}`} aria-current={p.id === current ? "location" : undefined}>
              {p.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const ADDRESS = "contact@joshhurlburt.com";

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
