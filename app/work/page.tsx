import type { Metadata } from "next";
import { getProjects, type Project } from "../../lib/content";
import Image from "next/image";
import { Arrow, Colophon, EMAIL, isArchived, ProjectLabel, Reg, Topbar } from "../parts";

export const metadata: Metadata = {
  title: "Work · Josh Hurlburt, full-stack developer",
  description: "Web apps and tools by Josh Hurlburt, each with its screens, stack and notes.",
};

export default function Work() {
  const projects = getProjects();
  const live = projects.filter((p) => !isArchived(p)).length;

  return (
    <main className="work-page">
      <section className="plate work-head" id="top" aria-labelledby="work-title">
        <Reg at="tl" />
        <Reg at="tr" />
        <Topbar page="work" />
        <div className="work-title">
          <h1 id="work-title">Work</h1>
          <div className="work-intro">
            <p className="lede">
              Web apps and tools I designed and built end to end. Each project has its own page with screens, stack and notes.
            </p>
            <p className="sheet">
              {projects.length} {projects.length === 1 ? "project" : "projects"} · {live} live
              {projects.length > live && ` · ${projects.length - live} archived`}
            </p>
          </div>
        </div>
      </section>

      <ol className="plate index">
        {projects.map((p, i) => (
          <WorkEntry key={p.slug} p={p} i={i} />
        ))}
      </ol>

      <section className="plate work-end" aria-labelledby="work-end-title">
        <h2 id="work-end-title">Have a web app or a tool that needs building?</h2>
        <div className="actions">
          <a className="btn" href={EMAIL}>
            Email me
          </a>
          <a className="quiet" href="/">
            Back to the home page
          </a>
        </div>
      </section>

      <Colophon />
    </main>
  );
}

function WorkEntry({ p, i }: { p: Project; i: number }) {
  const href = `/work/${p.slug}`;
  return (
    <li className="entry" id={p.slug}>
      {/* the cover repeats the title link for pointers; keyboards and screen readers get the title alone */}
      <a className="mount framed entry-cover" href={href} tabIndex={-1} aria-hidden="true" data-lifted={isArchived(p) || undefined}>
        <Image
          src={p.cover}
          alt=""
          width={p.coverSize.width}
          height={p.coverSize.height}
          sizes="(min-width: 760px) 46vw, 100vw"
          priority={i < 2}
        />
      </a>
      <header className="entry-head">
        <h2>
          <a href={href}>{p.title}</a>
        </h2>
        <p className="lede">{p.summary}</p>
        <ProjectLabel p={p} />
      </header>
      <a className="line-btn" href={href}>
        View the project
        <Arrow />
      </a>
    </li>
  );
}
