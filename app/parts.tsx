import Image from "next/image";
import type React from "react";
import type { ReactNode } from "react";
import type { Project } from "../lib/content";
import { Key, KeyScope, Specimen } from "./specimen";

export const EMAIL = "mailto:contact@joshhurlburt.com";

export function Ph({ children }: { children: ReactNode }) {
  return (
    <span className="ph">
      <b>Placeholder:</b> {children}
    </span>
  );
}

export function Reg({ at }: { at: "tl" | "tr" | "bl" | "br" }) {
  return <span className={`reg reg-${at}`} aria-hidden="true" />;
}

/** A drawn pen arrow, in the line's stroke. */
export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true" data-back={back || undefined}>
      <path d="M1 6h17M13 1l5 5-5 5" />
    </svg>
  );
}

/** The JTH logo, filled in the white pen. */
function Logo() {
  return (
    <svg viewBox="0 0 927 543" aria-hidden="true">
      <path d="M590.733 543H478V171.966H590.733V543ZM816.199 0H928V543H816.199V0ZM886.075 319.632H528.311V233.649H886.075V319.632Z" />
      <path d="M183.9 542C152.783 542 125.712 537.972 102.685 529.915C79.659 521.858 60.6777 510.082 45.7417 494.588C30.8056 478.474 19.2924 459.571 11.202 437.879C3.73402 415.568 0 390.467 0 362.578H106.419C106.419 376.832 108.286 390.467 112.02 403.482C116.377 415.878 123.845 426.104 134.425 434.161C145.004 441.598 159.94 445.317 179.233 445.317C204.126 445.317 222.485 437.879 234.309 423.005C246.134 408.131 252.046 379.931 252.046 338.407V257.528H365V319.814C365 353.901 362.511 384.889 357.532 412.779C353.176 440.049 344.463 463.29 331.394 482.503C318.325 501.715 299.966 516.59 276.317 527.126C252.668 537.042 221.863 542 183.9 542ZM143.76 257.528V172H365V257.528H254.38H143.76Z" />
      <rect x="144" width="448" height="85" />
    </svg>
  );
}

export function Topbar({ page }: { page: "home" | "work" | "other" }) {
  const home = page === "home" ? "" : "/";
  return (
    <header className="topbar">
      <a className="monogram" href={page === "home" ? "#top" : "/"} aria-label="Josh Hurlburt, home">
        <Logo />
      </a>
      <p className="who">
        Josh Hurlburt <span>Full-stack developer</span>
      </p>
      <nav aria-label="Site">
        <a href="/work" aria-current={page === "work" ? "page" : undefined}>
          Work
        </a>
        <a href={`${home}#about`}>About</a>
        <a href={`${home}#contact`}>Contact</a>
      </nav>
      <span className="open">Open for work</span>
    </header>
  );
}

export function Colophon() {
  return (
    <footer className="plate colophon">
      <Reg at="bl" />
      <Reg at="br" />
      <a className="monogram" href="/" aria-label="Josh Hurlburt, home">
        <Logo />
      </a>
      <p>Plotted and built by Josh Hurlburt, {new Date().getFullYear()}.</p>
      <a className="to-top" href="#top">
        Back to the top
      </a>
    </footer>
  );
}

// Digits stay tabular; , and . stay proportional so they don't gap the numbers.
export const tabular = (v: string) =>
  v.split(/([.,])/).map((t, i) =>
    t === "." || t === "," ? (
      <span key={i} className="punct">
        {t}
      </span>
    ) : (
      t
    ),
  );

// Renders the **bold** spans the project notes use; everything else stays plain text.
export const inline = (t: string) => t.split(/\*\*(.+?)\*\*/).map((s, i) => (i % 2 ? <b key={i}>{s}</b> : s));

export const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export const isArchived = (p: Project) => /archiv/i.test(p.status);

/** Role, year, status, type and live link: the project's label. */
export function ProjectLabel({ p }: { p: Project }) {
  const live = p.links?.live;
  return (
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
          <div key={k} data-status={k === "Status" ? (isArchived(p) ? "archived" : "live") : undefined}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      {live && (
        <div>
          <dt>Live at</dt>
          <dd>
            <a href={live} target="_blank" rel="noopener">
              {host(live)}
            </a>
          </dd>
        </div>
      )}
    </dl>
  );
}

/**
 * Everything a project page holds past its cover and story: extra screens, the AI pipeline, numbers, stack, notes and links.
 */
export function ProjectBody({ p }: { p: Project }) {
  const links = p.links ?? {};
  const plain = p.prints.filter((im) => !im.ai);
  const ai = p.prints.find((im) => im.ai);
  return (
    <>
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
                  sizes="(min-width: 1100px) 66vw, 100vw"
                  unoptimized={/\.(svg|gif)$/.test(im.src)}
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
                numbered
                caption={ai.caption}
                sizes="(min-width: 1100px) 90vw, 100vw"
              />
            </div>
            {p.aiCallouts?.length ? <Key callouts={p.aiCallouts} numbered className="key-diagram" /> : null}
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
              !links.caseStudy && <Ph>live link, or a line on why it is offline</Ph>
            )}
            {links.repo ? (
              <a href={links.repo} target="_blank" rel="noopener">
                Source code
              </a>
            ) : (
              <Ph>repo link, or say the code is private</Ph>
            )}
            {links.caseStudy && (
              <a href={links.caseStudy} target="_blank" rel="noopener">
                Read the write-up
              </a>
            )}
          </p>
        </div>
      </div>
    </>
  );
}
