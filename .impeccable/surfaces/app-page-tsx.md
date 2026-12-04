---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

## Scope

Portfolio home page (`app/page.tsx`), one page. Mode: Experience. The work leads from the first viewport.

## Audience and job

Recruiters (scan skill, stack, fit) and freelance clients (trust one developer with a whole app). Primary action: **See the work** (scrolls to the first project plate). Secondary: **Email me** (mailto). Proof: real project plates rendered from `content/projects/*.md` (files starting `_` ignored, `draft: true` hidden). Constraints: no rates or pricing; availability only "open for work"; no invented projects, clients, metrics or testimonials; missing content shows as marked placeholders.

## Direction contract

THESIS: The page is a natural-history plate book and Josh is the specimen. Each section is one plate, keyed with lettered callouts and hairline leaders to real facts. It refuses the developer-portfolio default: a split hero with a headshot, a stats strip, and a grid of project cards.

OWN-WORLD: The whole surface is a deep botanical-green field (drenched). Line work, platemarks and set text are off-white. One vermilion is used only for callout dots and the primary action. The display face is IM Fell English (engraved serif) for titles, "Fig." numbering and lettered keys. The body is Schibsted Grotesk with tabular figures. Every plate sits inside a hairline platemark. Screenshots are tipped-in prints with an off-white mount. Leaders are horizontal hairlines only, with no diagonals, glow or neon.

STORY: In seconds the visitor sees who Josh is and what he ships. Plate by plate they see two real shipped products, their AI pipelines and how he works. Then they either email him or keep reading.

FIRST VIEWPORT: The cutout portrait is Fig. 1 at poster scale, about 100svh tall, anchored right and bleeding off the right edge. Four horizontal leaders run from vermilion dots on the portrait to short labels: 6+ years, React · TypeScript · Python · C++ · SQL, performance · UX · DSA, AI-assisted work. The promise sits top-left in the large engraved serif: "Whole web apps and custom tools, from first sketch to shipped." Below it are the vermilion "See the work" button and the "Email me" text link. A JH monogram, the list of plates and "Open for work" form the top rule.

FORM: Pinned whole by the user, so there is no list position. seed: none (pinned). The user's words: "World: a natural-history plate where the specimen is me ... First viewport: my cutout portrait as Fig. 1 at poster scale, bleeding off the right edge, with hairline leaders to short factual labels". Signature interaction: hovering or focusing a callout or its key entry lights the leader and dot in vermilion and sets the label in full off-white with a vermilion underline (vermilion text fails contrast on the field). On touch, a tap does the same, and nothing is hidden by default. Motion grammar: leaders draw in once when a plate enters view. Under reduced motion the leaders are static.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Sequence

Fig. 1 (Josh) → one plate per project (by `plate`/`order`) → AI work plate (projects with `ai: true`) → Method plate (scope, build, ship, handover) → contact plate (warm portrait as a framed print, mailto, GitHub, LinkedIn).

## Unresolved

Method step wording, résumé PDF, PCFinder repo link, ThinkAutomated archive link, additional AI work. All are placeholders until supplied.
