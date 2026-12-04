import Image from "next/image";
import type React from "react";
import type { ReactNode } from "react";
import { getMethod, getProjects, type Callout, type Project } from "../lib/content";
import { CopyAddress, FoldingPlate, Key, KeyScope, PlateMore, PlateToggle, RunningBar, Specimen } from "./specimen";
import portrait from "../public/fig1-portrait.png";
import warmPortrait from "../public/contact-portrait.webp";

const EMAIL = "mailto:JTHGraphics@gmail.com";
const GITHUB = "https://github.com/JTHCode";
const LINKEDIN = "https://www.linkedin.com/in/josh-hurlburt-109b47255/";

// Dot positions are percentages of the portrait, placed on the feature each fact is pinned to.
const FIG1: Callout[] = [
  { label: "Practice", text: "6+ years building web apps and programs", at: [29.5, 12] },
  { label: "Focus", text: "performance · UX · DSA", at: [30, 23.5] },
  { label: "Workflow", text: "AI-assisted work", at: [41, 40] },
  { label: "Stack", text: "React · TypeScript · Python · C++ · SQL", at: [21, 73] },
];

// Schibsted's tnum also widens , and . so only the digits stay tabular.
const tabular = (v: string) =>
  v.split(/([.,])/).map((t, i) =>
    t === "." || t === "," ? (
      <span key={i} className="punct">
        {t}
      </span>
    ) : (
      t
    ),
  );

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

// Book furniture: the running head across the top of every plate, with its plate numeral.
function RunningHead({ n, title }: { n: number; title: string }) {
  return (
    <p className="running-head" aria-hidden="true">
      <span>J. Hurlburt, specimens of work</span>
      <span className="rh-title">{title}</span>
      <span className="plate-no">
        <small>Plate</small> {ROMAN[n] ?? n}
      </span>
    </p>
  );
}

function Ph({ children }: { children: ReactNode }) {
  return (
    <span className="ph">
      <b>Placeholder:</b> {children}
    </span>
  );
}

export default function Home() {
  const projects = getProjects();
  const method = getMethod();
  const next = Math.max(1, ...projects.map((p) => p.plate)) + 1;
  const fig = { method: next, contact: next + 1 };

  const plates = [
    ...projects.map((p) => ({ id: p.slug, n: ROMAN[p.plate] ?? String(p.plate), title: p.title })),
    { id: "method", n: ROMAN[fig.method], title: "Method" },
    { id: "contact", n: ROMAN[fig.contact], title: "Contact" },
  ];

  return (
    <main>
      <RunningBar plates={plates} />
      <section className="plate hero" id="fig-1" aria-labelledby="hero-title">
        <div className="hero-copy">
          <header className="masthead">
            <a className="monogram" href="/" aria-label="Josh Hurlburt, home">
              JH
            </a>
            <p className="who">
              Josh Hurlburt
              <span>Full-stack developer</span>
            </p>
          </header>
          <nav className="index" aria-label="Plates">
            <a href="#plates">Work</a>
            <a href="#method">Method</a>
            <a href="#contact">Contact</a>
            <span className="open">Open for work</span>
          </nav>

          <div className="promise">
            <h1 id="hero-title">Whole web apps and custom tools, from first sketch to shipped.</h1>
            <p className="lede">
              I design and build every layer myself: interface, server and database. One person owns the whole job.
            </p>
            <div className="actions">
              <a className="btn" href="#plates">
                See the work
              </a>
              <a className="quiet" href={EMAIL}>
                Email me
              </a>
            </div>
          </div>

          <p className="caption">Fig. 1. The specimen, chin on hand.</p>
        </div>

        <KeyScope>
          <Specimen
            className="fig1"
            img={portrait}
            alt="Josh Hurlburt: glasses, beard, cream textured shirt, chin resting on one hand, tattooed forearm across his body."
            callouts={FIG1}
            fullTerms
            priority
            sizes="(min-width: 1100px) 78svh, 110vw"
          />
          <Key callouts={FIG1} className="key-fig1" />
        </KeyScope>
      </section>

      <div id="plates">
        {projects.map((p, i) => (
          <ProjectPlate key={p.slug} p={p} flip={i % 2 === 1} />
        ))}
      </div>

      <section className="plate method" id="method" aria-labelledby="method-title">
        <RunningHead n={fig.method} title="Method" />
        <header className="plate-head">
          <h2 id="method-title">
            <span className="fig">Fig. {fig.method}.</span> Method
          </h2>
          <p className="lede">One developer from the first conversation to handover, in four stages.</p>
        </header>
        <figure className="section-fig">
          <MethodSection />
          <figcaption>Fig. {fig.method}a. One project in section, cut at its four stages.</figcaption>
        </figure>
        <ol className="stages">
          {method.map((s, i) => (
            <li key={s.name}>
              <i className="key-letter">{String.fromCharCode(97 + i)}.</i>
              <h3>{s.name}</h3>
              <p>{s.text || <Ph>one line on how you {s.name.toLowerCase()}</Ph>}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="plate contact" id="contact" aria-labelledby="contact-title">
        <RunningHead n={fig.contact} title="Correspondence" />
        <figure className="print">
          <Image
            src={warmPortrait}
            alt="Josh Hurlburt smiling outdoors, wearing glasses and a dark jacket, trees behind him."
            sizes="(min-width: 1100px) 30vw, 80vw"
          />
          <figcaption>Fig. {fig.contact}. J. Hurlburt, at ease.</figcaption>
        </figure>
        <div className="contact-text">
          <h2 id="contact-title">Have a web app or a tool that needs building?</h2>
          <p className="open">Open for work</p>
          <p className="lede">Tell me about the role or the project. Email reaches me directly.</p>
          <div className="actions">
            <a className="btn" href={EMAIL}>
              Email me
            </a>
            <CopyAddress />
          </div>
          <ul className="elsewhere">
            <li>
              <a href={GITHUB} rel="me noopener" target="_blank">
                GitHub
              </a>
            </li>
            <li>
              <a href={LINKEDIN} rel="me noopener" target="_blank">
                LinkedIn
              </a>
            </li>
            <li>
              <Ph>résumé PDF, if you want one linked</Ph>
            </li>
          </ul>
        </div>
      </section>

      <footer className="colophon">
        <a className="monogram" href="#fig-1" aria-label="Back to Fig. 1">
          JH
        </a>
        <p className="imprint">J. Hurlburt del. et fecit, {new Date().getFullYear()}.</p>
        <p>Drawn and built by the specimen. Set in IM Fell English and Schibsted Grotesk, and built with Next.js.</p>
        <a className="to-top" href="#fig-1">
          Back to Fig. 1
        </a>
      </footer>
    </main>
  );
}

// Renders the **bold** spans the project notes use; everything else stays plain text.
const inline = (t: string) => t.split(/\*\*(.+?)\*\*/).map((s, i) => (i % 2 ? <b key={i}>{s}</b> : s));

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function ProjectPlate({ p, flip }: { p: Project; flip: boolean }) {
  const callouts = p.callouts ?? [];
  const links = p.links ?? {};
  const plain = p.prints.filter((im) => !im.ai);
  const ai = p.prints.find((im) => im.ai);
  // What opening the plate adds, so the folded plate says what is inside it.
  const inside = [
    callouts.length > 0 && "the keyed cover",
    plain.length > 0 && `${plain.length} more ${plain.length === 1 ? "print" : "prints"}`,
    ai && "the AI pipeline",
    p.metrics?.length && "measurements",
    p.notes.length > 0 && "notes",
  ].filter(Boolean) as string[];
  const inventory = inside.length
    ? `Inside: ${inside.length > 1 ? `${inside.slice(0, -1).join(", ")} and ${inside.at(-1)}` : inside[0]}.`
    : undefined;
  return (
    <FoldingPlate id={p.slug} flip={flip}>
      <RunningHead n={p.plate} title={p.title} />
      <KeyScope>
        <div className="plate-top">
          <div className="plate-side">
            <header className="plate-head">
              <h2 id={`${p.slug}-title`}>
                <span className="fig">Fig. {p.plate}.</span> {p.title}
              </h2>
              <p className="lede">{p.summary}</p>
              <dl className="label">
                {(
                  [
                    ["Role", p.role],
                    ["Year", p.year],
                    ["Status", p.status],
                    ["Type", p.type],
                  ] as const
                )
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                {links.live && (
                  <div>
                    <dt>Live at</dt>
                    <dd>
                      <a href={links.live} target="_blank" rel="noopener">
                        {host(links.live)}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </header>
            <Key callouts={callouts} className="key-cover" />
            <PlateToggle inventory={inventory} />
          </div>

          <Specimen
            className="plate-figure"
            img={{ src: p.cover, ...p.coverSize }}
            alt={p.coverAlt}
            callouts={callouts}
            side={flip ? "right" : "left"}
            caption={`Fig. ${p.plate}a. ${p.title}: ${p.coverAlt.charAt(0).toLowerCase()}${p.coverAlt.slice(1)}.`}
            sizes="(min-width: 1100px) 60vw, 100vw"
            vtName={`cover-${p.slug}`}
          />

          {p.outcome && (
            <p className="outcome" style={{ viewTransitionName: `outcome-${p.slug}` }}>
              <i>Outcome.</i> {p.outcome}
            </p>
          )}
        </div>

        <PlateMore>
          {plain.length > 0 && (
            <div className="prints">
              {plain.map((im, i) => (
                <figure
                  key={im.src}
                  className="print-item"
                  data-tall={im.height > im.width || undefined}
                  style={
                    { flexGrow: im.width / im.height, "--ar": `${im.width} / ${im.height}` } as React.CSSProperties
                  }
                >
                  <a className="mount" href={im.src} target="_blank" rel="noopener">
                    <Image
                      src={im.src}
                      alt={im.alt}
                      width={im.width}
                      height={im.height}
                      sizes="(min-width: 1100px) 40vw, 100vw"
                      unoptimized={im.src.endsWith(".svg")}
                    />
                  </a>
                  <figcaption>
                    <span className="fig">
                      Fig. {p.plate}
                      {String.fromCharCode(98 + i)}.
                    </span>{" "}
                    {im.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {ai && (
            <KeyScope>
              <div className="dissect">
                <Specimen
                  className="plate-figure diagram"
                  img={ai}
                  alt={ai.alt}
                  callouts={p.aiCallouts ?? []}
                  lettered
                  caption={`Fig. ${p.plate}${String.fromCharCode(98 + plain.length)}. AI pipeline. ${ai.caption}`}
                  sizes="(min-width: 1100px) 90vw, 100vw"
                />
                {p.aiCallouts?.length ? <Key callouts={p.aiCallouts} className="key-diagram" /> : null}
                <a className="full-size" href={ai.src} target="_blank" rel="noopener">
                  Open the diagram full size
                </a>
              </div>
            </KeyScope>
          )}

          <div className="plate-foot">
            {p.metrics?.length ? (
              <div className="measure-block">
                {p.measureLead && <p className="measure-lead">{p.measureLead}</p>}
                <table className="measure">
                  <caption>Measurements</caption>
                  <tbody>
                    {p.metrics.map((m) => (
                      <tr key={m.label}>
                        <th scope="row">{m.label}</th>
                        <td>{tabular(m.value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            <div className="foot-side">
              {p.testimonial?.quote && (
                <blockquote className="testimonial">
                  <p>{p.testimonial.quote}</p>
                  <footer>
                    {p.testimonial.name}
                    {p.testimonial.role && `, ${p.testimonial.role}`}
                  </footer>
                </blockquote>
              )}

              <p className="composition">
                <i>Composition.</i> {p.stack.join(" · ")}
              </p>

              {p.notes.length > 0 && (
                <details className="notes">
                  <summary>Notes on the specimen</summary>
                  {p.notes.map((n) => (
                    <div key={n.heading}>
                      <h3>{n.heading}</h3>
                      <ul>
                        {n.items.map((t, i) => (
                          <li key={i}>{inline(t)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </details>
              )}

              <p className="links">
                {links.live ? (
                  <a href={links.live} target="_blank" rel="noopener">
                    Visit the live site
                  </a>
                ) : (
                  <Ph>live link, or a line on why it is offline</Ph>
                )}
                {links.repo ? (
                  <a href={links.repo} target="_blank" rel="noopener">
                    Source code
                  </a>
                ) : (
                  <Ph>repo link, or say the code is private</Ph>
                )}
                {links.caseStudy && <a href={links.caseStudy}>Case study</a>}
              </p>
            </div>
          </div>
          <PlateToggle foot />
        </PlateMore>
      </KeyScope>
    </FoldingPlate>
  );
}

// Method drawn as one specimen cut in section: four bands, each its own engraving texture, lettered like a key.
function MethodSection() {
  return (
    <div
      className="section-bar"
      role="img"
      aria-label="One project drawn as a bar cut into four bands: scope, build, ship, handover."
    >
      {["stipple", "vrule", "hrule", "grid"].map((b, i) => (
        <span key={b} className={`band band-${i + 1} ${b}`}>
          <i className="band-dot">{String.fromCharCode(97 + i)}</i>
        </span>
      ))}
    </div>
  );
}
