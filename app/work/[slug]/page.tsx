import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { getProjects } from "../../../lib/content";
import { Arrow, Colophon, EMAIL, isArchived, ProjectBody, ProjectLabel, Reg, Topbar } from "../../parts";
import { Key, KeyScope, Specimen } from "../../specimen";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  const all = getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return { p: all[i], next: all.length > 1 ? all[(i + 1) % all.length] : undefined };
};

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { p } = await find(params);
  return { title: `${p.title} · Josh Hurlburt`, description: p.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { p, next } = await find(params);
  const callouts = p.callouts ?? [];

  return (
    <main className="project-page">
      <section className="plate pp-head" id="top" aria-labelledby="pp-title">
        <Reg at="tl" />
        <Reg at="tr" />
        <Topbar page="work" />
        <div className="pp-intro">
          <a className="back" href="/work">
            <Arrow back />
            All work
          </a>
          <h1 id="pp-title" style={{ "--chars": p.title.length } as CSSProperties}>
            {p.title}
          </h1>
          <div className="pp-facts">
            <p className="lede">{p.summary}</p>
            <ProjectLabel p={p} />
          </div>
        </div>
      </section>

      <KeyScope>
        <section className="plate pp-cover" id={`${p.slug}-cover`} aria-label="The product">
          <div className="mount framed" data-lifted={isArchived(p) || undefined}>
            <Specimen
              img={{ src: p.cover, ...p.coverSize }}
              alt={p.coverAlt}
              callouts={callouts}
              sizes="(min-width: 1100px) 90vw, 100vw"
              priority
            />
          </div>
          {callouts.length > 0 && <Key callouts={callouts} className="key-cover" />}
        </section>
      </KeyScope>

      {(p.story.length > 0 || p.outcome) && (
        <section className="plate pp-story" aria-label="The story">
          {p.story.map((s) => (
            <div key={s.heading} className="story">
              <h2>{s.heading}</h2>
              <div>
                {s.items.map((t, k) => (
                  <p key={k}>{t}</p>
                ))}
              </div>
            </div>
          ))}
          {p.outcome && (
            <div className="story">
              <h2>Outcome</h2>
              <p className="outcome">{p.outcome}</p>
            </div>
          )}
        </section>
      )}

      <section className="plate pp-body" aria-label="Screens, pipeline and build">
        <ProjectBody p={p} />
      </section>

      {next && (
        <nav className="plate pp-next" aria-label="Next project">
          <a href={`/work/${next.slug}`}>
            <span className="pp-next-label">Next project</span>
            <span className="pp-next-title">
              {next.title}
              <Arrow />
            </span>
          </a>
        </nav>
      )}

      <section className="plate work-end" aria-labelledby="work-end-title">
        <h2 id="work-end-title">Have a web app or a tool that needs building?</h2>
        <div className="actions">
          <a className="btn" href={EMAIL}>
            Email me
          </a>
          <a className="quiet" href="/work">
            Back to all work
          </a>
        </div>
      </section>

      <Colophon />
    </main>
  );
}
