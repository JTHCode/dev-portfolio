import Image from "next/image";
import type React from "react";
import type { ReactNode } from "react";
import { getMethod, getProjects, type Project } from "../lib/content";
import { CopyAddress, FoldingPlate, Key, KeyScope, PlateMore, PlateToggle, RunningBar, Specimen } from "./specimen";
import { Route } from "./line";
import plot from "./plot/portrait.json";
import warmPortrait from "../public/contact-portrait.webp";

const EMAIL = "mailto:JTHGraphics@gmail.com";
const GITHUB = "https://github.com/JTHCode";
const LINKEDIN = "https://www.linkedin.com/in/josh-hurlburt-109b47255/";

const FACTS = [
  ["Practice", "6+ years building web apps and programs"],
  ["Stack", "React · TypeScript · Python · C++ · SQL"],
  ["Focus", "Performance · UX · DSA"],
  ["Workflow", "AI-assisted work"],
] as const;

// Digits stay tabular; , and . stay proportional so they don't gap the numbers.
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

function Ph({ children }: { children: ReactNode }) {
  return (
    <span className="ph">
      <b>Placeholder:</b> {children}
    </span>
  );
}

function Reg({ at }: { at: "tl" | "tr" | "bl" | "br" }) {
  return <span className={`reg reg-${at}`} aria-hidden="true" />;
}

export default function Home() {
  const projects = getProjects();
  const method = getMethod();
  const sections = [
    ...projects.map((p) => ({ id: p.slug, title: p.title })),
    { id: "how", title: "How I work" },
    { id: "contact", title: "Contact" },
  ];
  const strokes = plot.d.match(/M/g)?.length ?? 0; // readout counts from the drawing itself
  const endX = (plot.end[0] / plot.w) * 100;
  const endY = (plot.end[1] / plot.h) * 100;

  return (
    <main>
      <Route />
      <RunningBar plates={sections} />

      <section className="plate hero" id="top" aria-labelledby="hero-title">
        <Reg at="tl" />
        <Reg at="tr" />
        <header className="topbar">
          <a className="monogram" href="#top" aria-label="Josh Hurlburt, top of the page">
            JH
          </a>
          <p className="who">
            Josh Hurlburt <span>Full-stack developer</span>
          </p>
          <nav aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#how">How I work</a>
            <a href="#contact">Contact</a>
          </nav>
          <span className="open">Open for work</span>
        </header>

        <div className="hero-copy">
          <h1 id="hero-title">Whole web apps and custom tools, from first sketch to shipped.</h1>
          <p className="lede">
            I design and build every layer myself: interface, server and database. One person owns the whole job.
          </p>
          <div className="actions">
            <a className="btn" href="#work">
              See the work
            </a>
            <a className="quiet" href={EMAIL}>
              Email me
            </a>
          </div>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="plot" style={{ "--plot-ar": `${plot.w} / ${plot.h}` } as React.CSSProperties}>
          <div className="plot-art">
          <svg
            viewBox={`0 0 ${plot.w} ${plot.h}`}
            role="img"
            aria-label="Josh Hurlburt drawn as one continuous pen line: glasses, beard, chin resting on one hand, arms folded."
          >
            <path d={plot.d} pathLength={1} />
          </svg>
          <span className="line-start" data-line-start style={{ left: `${endX}%`, top: `${endY}%` }} />
          </div>
          <figcaption className="readout">
            <span>Plot 01 · Portrait</span>
            <span>
              {strokes} {strokes === 1 ? "line" : "lines"} · {strokes - 1} pen lifts
            </span>
            <span>{plot.passes} passes</span>
          </figcaption>
        </figure>
      </section>

      <div id="work" className="work">
        {projects.map((p) => (
          <ProjectPlate key={p.slug} p={p} />
        ))}
      </div>

      <section className="plate how" id="how" aria-labelledby="how-title">
        <header className="section-head">
          <h2 id="how-title">How I work</h2>
          <p className="lede">One developer from the first conversation to handover, in four passes.</p>
        </header>
        <ol className="passes">
          {method.map((s, i) => (
            <li key={s.name}>
              <span className="pass-no" data-line="pass">
                Pass {i + 1}
              </span>
              <h3>{s.name}</h3>
              <p>{s.text || <Ph>one line on how you {s.name.toLowerCase()}</Ph>}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="plate contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-text">
          <h2 id="contact-title">Have a web app or a tool that needs building?</h2>
          <p className="open">Open for work</p>
          <p className="lede">Tell me about the role or the project. Email reaches me directly.</p>
          <div className="actions">
            <a className="btn" href={EMAIL}>
              Email me
            </a>
          </div>
          <p className="address" data-line="end">
            <CopyAddress />
          </p>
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
        <figure className="mount contact-photo">
          <Image
            src={warmPortrait}
            alt="Josh Hurlburt smiling outdoors, wearing glasses and a dark jacket, trees behind him."
            sizes="(min-width: 1100px) 28vw, 80vw"
          />
        </figure>
      </section>

      <footer className="plate colophon">
        <Reg at="bl" />
        <Reg at="br" />
        <a className="monogram" href="#top" aria-label="Back to the top">
          JH
        </a>
        <p>
          Plotted and built by Josh Hurlburt, {new Date().getFullYear()}. Set in Anybody and Hanken Grotesk, built
          with Next.js.
        </p>
        <a className="to-top" href="#top">
          Back to the top
        </a>
      </footer>
    </main>
  );
}

// Renders the **bold** spans the project notes use; everything else stays plain text.
const inline = (t: string) => t.split(/\*\*(.+?)\*\*/).map((s, i) => (i % 2 ? <b key={i}>{s}</b> : s));

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function ProjectPlate({ p }: { p: Project }) {
  const callouts = p.callouts ?? [];
  const links = p.links ?? {};
  const plain = p.prints.filter((im) => !im.ai);
  const ai = p.prints.find((im) => im.ai);
  const archived = /archiv/i.test(p.status);
  // The project's contents map: every part it holds, numbered, each a link into the project.
  const parts = [
    { id: "cover", name: "The product", show: true },
    { id: "screens", name: plain.length === 1 ? "One more screen" : `${plain.length} more screens`, show: plain.length > 0 },
    { id: "pipeline", name: "The AI pipeline", show: !!ai },
    { id: "numbers", name: "Numbers", show: !!p.metrics?.length },
    { id: "build", name: "Stack and notes", show: true },
  ].filter((x) => x.show);

  return (
    <FoldingPlate id={p.slug} flip={false}>
      <KeyScope>
        <div className="plate-top">
          <div className="plate-side">
            <header className="project-head">
              <h2 id={`${p.slug}-title`}>{p.title}</h2>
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
                    <div key={k} data-status={k === "Status" ? (archived ? "archived" : "live") : undefined}>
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
            <nav className="contents" aria-label={`${p.title} contents`}>
              <ol>
                {parts.map((x) => (
                  <li key={x.id}>
                    <a href={`#${p.slug}-${x.id}`}>{x.name}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <PlateToggle />
          </div>

          <div className="cover" id={`${p.slug}-cover`}>
            <div className="mount" data-line="wrap" data-line-lifted={archived || undefined}>
              <Specimen
                className="cover-figure"
                img={{ src: p.cover, ...p.coverSize }}
                alt={p.coverAlt}
                callouts={callouts}
                sizes="(min-width: 1100px) 58vw, 100vw"
                vtName={`cover-${p.slug}`}
              />
            </div>
            {p.outcome && (
              <p className="outcome" style={{ viewTransitionName: `outcome-${p.slug}` }}>
                <b>Outcome.</b> {p.outcome}
              </p>
            )}
            <Key callouts={callouts} className="key-cover" />
          </div>
        </div>

        <PlateMore>
          {plain.length > 0 && (
            <div className="screens" id={`${p.slug}-screens`}>
              {plain.map((im) => (
                <figure
                  key={im.src}
                  className="screen"
                  style={{ flexGrow: im.width / im.height, "--ar": `${im.width} / ${im.height}` } as React.CSSProperties}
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
                  <figcaption>{im.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}

          {ai && (
            <KeyScope>
              <div className="pipeline" id={`${p.slug}-pipeline`}>
                <h3>The AI pipeline</h3>
                <div className="mount">
                  <Specimen
                    className="diagram"
                    img={ai}
                    alt={ai.alt}
                    callouts={p.aiCallouts ?? []}
                    lettered
                    caption={ai.caption}
                    sizes="(min-width: 1100px) 90vw, 100vw"
                  />
                </div>
                {p.aiCallouts?.length ? <Key callouts={p.aiCallouts} className="key-diagram" /> : null}
                <a className="full-size" href={ai.src} target="_blank" rel="noopener">
                  Open the diagram full size
                </a>
              </div>
            </KeyScope>
          )}

          <div className="project-foot">
            {p.metrics?.length ? (
              <div className="numbers" id={`${p.slug}-numbers`}>
                <h3>Numbers</h3>
                {p.measureLead && <p className="measure-lead">{p.measureLead}</p>}
                <table className="measure">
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

            <div className="build" id={`${p.slug}-build`}>
              <h3>Stack and notes</h3>
              {p.testimonial?.quote && (
                <blockquote className="testimonial">
                  <p>{p.testimonial.quote}</p>
                  <footer>
                    {p.testimonial.name}
                    {p.testimonial.role && `, ${p.testimonial.role}`}
                  </footer>
                </blockquote>
              )}
              <ul className="stack">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              {p.notes.length > 0 && (
                <details className="notes">
                  <summary>Technical notes</summary>
                  {p.notes.map((n) => (
                    <div key={n.heading}>
                      <h4>{n.heading}</h4>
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
