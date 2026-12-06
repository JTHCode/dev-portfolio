import type { Metadata } from "next";
import { Colophon, Reg, Topbar } from "./parts";

export const metadata: Metadata = {
  title: "Page not found · Josh Hurlburt, full-stack developer",
};

export default function NotFound() {
  return (
    <main>
      <section className="plate lost" aria-labelledby="lost-title">
        <Reg at="tl" />
        <Reg at="tr" />
        <Topbar page="other" />
        <div className="lost-body">
          {/* the pen, lifted: the line runs on dashed and stops short, as it does for an archived project */}
          <svg className="lost-line" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 30 C 120 30 160 8 260 14 S 420 52 520 34" />
          </svg>
          <h1 id="lost-title">Nothing is drawn at this address.</h1>
          <p className="lede">The link may be old, or the address may have a typo. The work and the way to reach me are still here.</p>
          <div className="actions">
            <a className="btn" href="/work">
              See the work
            </a>
            <a className="quiet" href="/">
              Back to the home page
            </a>
          </div>
        </div>
      </section>
      <Colophon />
    </main>
  );
}
