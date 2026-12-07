import Image from "next/image";
import type React from "react";
import { getFeatured, type Project } from "../lib/content";
import { CopyAddress, RunningBar, Specimen } from "./specimen";
import { Route } from "./line";
import { Arrow, Colophon, EMAIL, isArchived, Ph, ProjectLabel, Reg, tabular, Topbar } from "./parts";
import plot from "./plot/portrait.json";
import headshot from "../public/headshot-3.webp";
import ibmThumb from "../public/certificates/ibm-ai-developer.webp";
import mlThumb from "../public/certificates/build-a-machine-learning-model.webp";
import cppThumb from "../public/certificates/learn-intermediate-cpp.webp";
import pythonThumb from "../public/certificates/learn-advanced-python-3.webp";

const GITHUB = "https://github.com/JTHCode";
const LINKEDIN = "https://www.linkedin.com/in/josh-hurlburt-109b47255/";

const FACTS = [
  ["Practice", "6+ years building web apps and programs"],
  ["Stack", "React · TypeScript · Python · C++ · SQL"],
  ["Focus", "AI Integrations · UX · DSA"],
  ["AI", "Experienced in OpenAI pipelines and tools"],
] as const;

// From the certificate PDF, which lists one more course than the Coursera verify page.
const IBM_COURSES = [
  "Introduction to Software Engineering",
  "AI Foundations: How Artificial Intelligence Works",
  "Generative AI Essentials: From Fundamentals to Real-World Applications",
  "Prompt Engineering for Generative AI: Build Better AI Prompts",
  "Introduction to HTML, CSS, & JavaScript",
  "Python for Data Science & AI: Hands-On Development",
  "Build & Deploy AI Applications with Python & Flask",
  "Building Generative AI-Powered Applications with Python",
  "Generative AI: Elevate your Software Development Career",
  "Software Developer Career Guide and Interview Preparation",
];

// Codecademy certificates, newest first.
const CERTS = [
  {
    title: "Build a Machine Learning Model",
    kind: "Skill Path",
    date: "Mar 2026",
    thumb: mlThumb,
    pdf: "/certificates/build-a-machine-learning-model.pdf",
    verify: "https://www.codecademy.com/profiles/JoshHurlburt/certificates/276d706edb9c456cbbbaa04616892f5d",
  },
  {
    title: "Learn Intermediate C++",
    kind: "Course",
    date: "Feb 2026",
    thumb: cppThumb,
    pdf: "/certificates/learn-intermediate-cpp.pdf",
    verify: "https://www.codecademy.com/profiles/JoshHurlburt/certificates/214fd9535e024b808ce7ddc8c6d50ae3",
  },
  {
    title: "Learn Advanced Python 3",
    kind: "Course",
    date: "Oct 2025",
    thumb: pythonThumb,
    pdf: "/certificates/learn-advanced-python-3.pdf",
    verify: "https://www.codecademy.com/profiles/JoshHurlburt/certificates/9360ffd5f85216dc4fbe5b19fe1db5e4",
  },
];

export default function Home() {
  const projects = getFeatured();
  const sections = [
    ...projects.map((p) => ({ id: p.slug, title: p.title })),
    { id: "about", title: "About" },
    { id: "coursework", title: "Coursework" },
    { id: "contact", title: "Contact" },
  ];
  const endX = (plot.end[0] / plot.w) * 100;
  const endY = (plot.end[1] / plot.h) * 100;

  return (
    <main>
      <Route />
      <RunningBar plates={sections} />

      <section className="plate hero" id="top" aria-labelledby="hero-title">
        <Reg at="tl" />
        <Reg at="tr" />
        <Topbar page="home" />

        <div className="hero-copy">
          <h1 id="hero-title">Web apps and tools, from sketch to ship.</h1>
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
          </figcaption>
        </figure>
      </section>

      <div id="work" className="work">
        {projects.map((p) => (
          <ProjectPlate key={p.slug} p={p} />
        ))}
      </div>

      <section className="plate more-work" aria-labelledby="more-work-title">
        <h2 id="more-work-title" data-line="pass">
          More work, all on one page.
        </h2>
        <div className="more-work-body">
          <p className="lede">The Work page keeps every project in my portfolio, each one open to its screens, stack and notes.</p>
          <a className="btn" href="/work">
            See all the work
          </a>
        </div>
      </section>

      <section className="plate about" id="about" aria-labelledby="about-title">
        <header className="about-head">
          {/* empty on purpose: the page line draws a waving hand into this box as it passes */}
          <div className="hand" data-line="hand" aria-hidden="true" />
          <h2 id="about-title">Hey, I’m Josh</h2>
        </header>
        <figure className="mount about-photo">
          <Image
            src={headshot}
            alt="Josh Hurlburt smiling, wearing glasses and a dark collared shirt, in a bright office."
            sizes="(min-width: 900px) 24vw, 80vw"
          />
        </figure>
        <ol className="chapters">
          <li>
            <h3 data-line="pass">At 13</h3>
            <p className="lede">
              I fell in love with coding when I built my first website at 13. I’ve taught myself along the way, and I keep
              coming back for the same reason. Nothing else gets me quite as excited as sitting down with a problem I don’t
              know how to solve yet and seeing what I can build.
            </p>
          </li>
          <li>
            <h3 data-line="pass">
              <a href="/work/pcfinder">PCFinder</a>
            </h3>
            <p>
              PCFinder is one of the projects I’m proudest of: I built it on my own, connecting OpenAI, Amazon product data
              and a Postgres catalog behind one quiz, and it earns affiliate revenue. I bring the same problem solving to my
              work in consumer finance, where I lead and train a team that helps customers reach their financial goals.
            </p>
          </li>
          <li>
            <h3 data-line="pass">Now</h3>
            <p>
              I’m ready to make software development my full-time work. If you have a project in mind or you’re hiring a
              developer, I’d love to hear what you’re building.
            </p>
            <a className="line-btn" href="#contact">
              Get in touch
              <Arrow />
            </a>
          </li>
        </ol>
      </section>

      <section className="plate coursework" id="coursework" aria-labelledby="coursework-title">
        <header className="coursework-head">
          <div className="coursework-title">
            <h2 id="coursework-title">Coursework</h2>
            {/* empty on purpose: the page line draws a graduation cap into this box, as it does the hand above */}
            <div className="cap" data-line="cap" aria-hidden="true" />
          </div>
          <p className="lede" data-line="pass">
            Some of the certificates I’ve earned. Each one links to issuer’s record.
          </p>
        </header>

        <article className="cert-lead" aria-labelledby="cert-ibm">
          <a
            className="mount cert-thumb"
            href="/certificates/ibm-ai-developer.pdf"
            target="_blank"
            rel="noopener"
            aria-label="IBM AI Developer certificate (PDF)"
          >
            <Image src={ibmThumb} alt="" sizes="(min-width: 900px) 52vw, 90vw" />
          </a>
          <div className="cert-text">
            <h3 id="cert-ibm">IBM AI Developer</h3>
            <p className="cert-meta">Professional Certificate · IBM, through Coursera · Sep 2025</p>
            <details className="cert-courses">
              <summary>{IBM_COURSES.length} courses</summary>
              <ol>
                {IBM_COURSES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
            </details>
            <a className="verify" href="https://coursera.org/verify/professional-cert/OWB9N6RAPFVO" target="_blank" rel="noopener">
              Verify on Coursera
              <Arrow />
            </a>
          </div>
        </article>

        <ul className="certs">
          {CERTS.map((c) => (
            <li key={c.title}>
              <a className="mount cert-thumb" href={c.pdf} target="_blank" rel="noopener" aria-label={`${c.title} certificate (PDF)`}>
                <Image src={c.thumb} alt="" sizes="(min-width: 900px) 28vw, 10rem" />
              </a>
              <div className="cert-text">
                {/* Anybody's plus signs are small and touch, so "++" is set in the body face */}
                <h3>{c.title.split(/(\+\+)/).map((s, i) => (i % 2 ? <span key={i} className="plus">{s}</span> : s))}</h3>
                <p className="cert-meta">
                  {c.kind} · Codecademy · {c.date}
                </p>
                <a className="verify" href={c.verify} target="_blank" rel="noopener" aria-label={`Verify ${c.title} on Codecademy`}>
                  Verify
                  <Arrow />
                </a>
              </div>
            </li>
          ))}
        </ul>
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
      </section>

      <Colophon />
    </main>
  );
}

function ProjectPlate({ p }: { p: Project }) {
  const href = `/work/${p.slug}`;
  const figures = p.metrics?.filter((m) => m.home) ?? [];
  // The project's brief, taken from its Problem and Built callouts: the job, then what he made for it.
  const brief = ["Problem", "Built"].flatMap((k) => p.callouts?.find((c) => c.label === k) ?? []);

  return (
    <section className="plate project" id={p.slug} aria-labelledby={`${p.slug}-title`}>
      <div className="plate-top">
        <div className="plate-side">
          <header className="project-head">
            <h2 id={`${p.slug}-title`}>{p.title}</h2>
            <p className="lede">{p.summary}</p>
            <ProjectLabel p={p} />
          </header>
          {brief.length > 0 && (
            <dl className="brief" data-lifted={isArchived(p) || undefined}>
              {brief.map((c) => (
                <div key={c.label}>
                  <dt>{c.label}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
          )}
          <a className="line-btn" href={href}>
            View the project
            <Arrow />
          </a>
        </div>

        <div className="cover">
          <a
            className="mount"
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            data-line="wrap"
            data-line-lifted={isArchived(p) || undefined}
          >
            <Specimen
              className="cover-figure"
              img={{ src: p.cover, ...p.coverSize }}
              alt=""
              callouts={[]}
              sizes="(min-width: 1100px) 58vw, 100vw"
            />
          </a>
          {p.outcome && (
            <p className="outcome">
              <b>Outcome.</b> {p.outcome}
            </p>
          )}
          {figures.length > 0 && (
            <dl className="figures">
              {figures.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{tabular(m.value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
