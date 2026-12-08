---
name: Josh Hurlburt
description: One unbroken pen-plotter line on gridded cobalt drafting stock, drawing the developer and then carrying the work to the email address.
colors:
  stock: "#2433c4"
  pen: "#f3f0e8"
  pen-soft: "#c9cdf3"
  pen-faint: "rgb(243 240 232 / 0.28)"
  orange: "#ff6b2c"
  orange-hi: "#ff8550"
  navy: "#0d1452"
  grid-minor: "rgb(243 240 232 / 0.05)"
  grid-major: "rgb(243 240 232 / 0.095)"
typography:
  display:
    fontFamily: "Anybody, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(3rem, min(5.4vw, 9.4svh), 5.4rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Anybody, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Anybody, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 118"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.08rem, 1.3vw, 1.28rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  figure:
    fontFamily: "Anybody, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    fontFeature: "'tnum', 'lnum'"
rounded:
  hairline: "2px"
  round: "50%"
spacing:
  page: "clamp(22px, 5vw, 84px)"
  gap-sm: "0.75rem"
  gap-md: "1.25rem"
  gap-lg: "2rem"
  section: "clamp(5rem, 10vw, 8rem)"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy}"
    rounded: "{rounded.hairline}"
    padding: "0 1.75rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.orange-hi}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.pen}"
    rounded: "{rounded.hairline}"
    padding: "0 1.25rem 0 1rem"
    height: "3rem"
  mount:
    backgroundColor: "{colors.navy}"
    rounded: "{rounded.hairline}"
    padding: "clamp(6px, 0.8vw, 12px)"
  drawing-frame:
    borderColor: "{colors.pen-soft}"
    offset: "clamp(6px, 0.9vw, 10px)"
    extension: "clamp(9px, 1.1vw, 14px)"
  drawing-frame-hover:
    borderColor: "{colors.orange}"
  spec-sheet:
    ruleColor: "{colors.pen}"
    rowRuleColor: "{colors.pen-faint}"
    padding: "1.1rem 1.5rem 1.1rem 0"
  notes-panel:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.pen-soft}"
    rounded: "{rounded.hairline}"
    padding: "1.25rem 1.5rem"
  callout-pin:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.pen}"
    rounded: "{rounded.round}"
    size: "1.75rem"
  callout-pin-active:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.navy}"
  running-bar:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.pen-soft}"
    height: "3.5rem"
---

# Design System: Josh Hurlburt

## Overview

**Creative North Star: "One Line"**

The page is a single sheet of saturated cobalt drafting stock, ruled with a faint grid, and one pen-plotter line drawn across it. The line first plots Josh's portrait as one continuous ridgeline stroke, steps off its last pass, wraps each project's mounted screenshot, ticks past each method pass in the margin, and comes to rest along the baseline of the email address. One line, one person, start to finish: the drawing is the argument.

Everything else is set in the same two inks the plotter would hold, and annotated the way a drawing is: mono capitals for every label, dashed construction frames around mounted prints, and a dimension line above each project screenshot. Line work and set text are a white gel-pen off-white; dense material (screenshot mats, technical notes) sits on deep navy; one fluorescent orange pen is reserved for the leg being drawn right now and for the primary action. Type is a wide, heavy grotesk for display, a plain grotesk for reading, and a small mono for the drawing's notes. The density is poster-like at the top and gets quieter and more tabular as the page goes down into the evidence.

The world refuses the dark developer portfolio (terminal costume, neon, a grid of project cards) and the cream editorial serif. The mono here is a draftsman's lettering, never code. It has no light theme; the stock is the surface.

**Key Characteristics:**
- One full-bleed cobalt surface ruled as drafting film (24px minor grid, 120px major); no cards, no alternating section bands.
- A page-long SVG line, scroll-drawn, running behind all type.
- Two inks plus one orange pen; orange is never text.
- Wide heavy display (Anybody, width axis 104 to 140) over a plain grotesk body (Hanken Grotesk), with IBM Plex Mono capitals for labels.
- Drafting marks from the plotter's own vocabulary: the grid, registration crosses, plot readouts, dashed construction frames with corner extension lines, dimension lines, numbered circles, solid and dashed pen strokes.
- Hairline 2px corners on rectangles; true circles for numbers, pins and the monogram.

## Colors

A drenched single-hue system: cobalt paper, white pen, navy mats, and one fluorescent orange.

### Primary
- **Fluorescent Plotter Orange** (orange): the active leg of the page line, the pen nib that rides its tip, the primary button fill, the text caret, and a drawing frame while its print is hovered. Hover lifts to **Orange Highlighter** (orange-hi). Nothing else.

### Neutral
- **Cobalt Stock** (stock): the whole page surface, the running bar, and the theme color. Also the knockout ring around the orange nib so it reads as sitting on the paper.
- **Gel Pen White** (pen): all set text, headlines, the portrait stroke, completed line legs, outline buttons, focus rings, and the solid "live" status stroke.
- **Soft Pen** (pen-soft): secondary text (definition terms, captions, readouts, the running bar's current-section label, notes body), the archived dashed stroke, and lifted line legs. Holds 5.7:1 on the stock.
- **Faint Pen** (pen-faint): hairline rules, registration crosses, placeholder dashes, and link underlines at rest. Never used for text.
- **Grid Lines** (grid-minor, grid-major): the drafting grid on the stock, Gel Pen White at 5% and 9.5%. Only the background uses them; they must never compete with body text.
- **Mat Navy** (navy): screenshot mounts, the technical-notes panel, callout pin fills, button text on orange, and selection text.

### Named Rules
**The One Orange Pen Rule.** Orange used scarcely for things like the leg being drawn, its nib, the primary actions (See the work, Email me, etc.), and the drawing frame of the print being pointed at.

**The Two Inks Rule.** Every non-orange mark is Gel Pen White at full, soft or faint strength, or Mat Navy. A new surface introduces no new hue.

## Typography

**Display Font:** Anybody, variable width axis (with Arial Narrow, system-ui)
**Body Font:** Hanken Grotesk (with system-ui)
**Label Font:** IBM Plex Mono 400 and 500 (with ui-monospace)

**Character:** A stretched, heavy poster grotesk pulled wide like plotter lettering, against a calm modern grotesk that stays out of the way, annotated in small mono capitals like the notes on a technical drawing. Numbers get tabular figures from the display face.

### Hierarchy
- **Display** (800, clamp(3rem, min(5.4vw, 9.4svh), 5.4rem), 0.94, width 112): the hero headline only. On phones it narrows to width 104 at clamp(2.5rem, 11.5vw, 3.4rem).
- **Headline** (800, clamp(2.6rem, 5vw, 4.6rem), 0.98, width 125): section heads (How I work, Contact). Project names use width 108 and are sized to their column with container units so a long name sets on one line.
- **Title** (800, clamp(1.6rem, 2.6vw, 2.25rem), width 118): sub-sections inside an open project; method pass names step up to clamp(1.8rem, 3vw, 2.5rem).
- **Body** (400, 17px root at 106.25%, 1.55): reading text; ledes at clamp(1.08rem, 1.3vw, 1.28rem) capped at 34em; notes capped at 68ch.
- **Label** (IBM Plex Mono 400, 0.72rem, uppercase, 0.08em tracking, 1.45): definition terms (Role, Year, Status), the brief's Problem/Built, figure labels, hero fact labels, the portrait readout, certificate details, the open-for-work status, the role under the name and the footer line, in Soft Pen. Table column heads and the course-list toggle use 500. Values beside a label stay in Hanken Grotesk.
- **Figure** (Anybody 800, 1.35rem, tabular lining numerals): metric values, right-aligned; commas and periods stay proportional.

### Named Rules
**The Wide Display Rule.** Every display setting uses Anybody at weight 800 or 900 with the width axis above 100 (104 to 140). Body type never borrows the display face except for bold lead-ins, figures and the email address.

**The Draftsman's Mono Rule.** Mono is lettering on a drawing, not a terminal. It sets labels and notes only: small, uppercase, tracked, in Soft Pen. Never headings, body, buttons or anything that imitates code (no prompts, brackets or syntax colours).

## Layout

One column of full-width plates with a fluid side gutter (page: clamp(22px, 5vw, 84px)) and generous vertical rhythm (section padding clamp(5rem, 10vw, 8rem); projects clamp(4rem, 10vw, 8rem) on top). The hero fills the first viewport: copy left at up to min(50rem, 58vw), the plotted portrait anchored bottom right at poster scale, bleeding slightly past the gutter, with its readout set to its left.

A project is a two-column plate: a side column (18rem to 26rem) holding name, lede, the label list, the Problem → Built brief and the project link, against a cover column (up to 48rem) with the mounted screenshot. Under the cover sit the outcome and, for projects that flag metrics with `home: true`, a row of figures: each value in Anybody 800 (width 112, clamp(2rem, 3.4vw, 2.75rem), tabular) over its Soft Pen label, above a Faint Pen hairline. Opened, the cover column takes the rest of the width and the plate unfolds downward into screens, an optional diagram, and a numbers-and-stack foot. Every home section (hero, projects, More work, the greeting, Contact) starts on the page gutter; nothing is indented off it. In the greeting the line draws the waving hand after "Hey, I'm Josh" (on phones, before it, where the line arrives down the left margin). The greeting is a two-column grid (areas "head photo" / "chapters photo", photo column 13rem to 19rem): the framed photo sits beside the heading and runs down beside the chapters. Coursework is a heading and lede over one spec-sheet table.

Breakpoints: at 1100px projects stack to one column (project order: head, brief, cover, link); at 900px the greeting stacks heading, photo, chapters; the hero keeps two columns, copy left and the portrait in flow beside it, with the facts in two columns. At 720px the hero goes to one column and reorders so the portrait follows the actions, the greeting's hand box shrinks so "Hey, I'm Josh" sets on two lines, the running bar folds its section list behind the current section's name (a tap opens it), pass numbers move above their names, and the coursework table drops its thumbnail, issuer, type and date columns, folding those three into one mono line under each title. On narrow screens the page line travels the left and right margins (6px from the edge) so it never crosses text.

### Named Rules
**The Behind The Type Rule.** The page line lives on a layer beneath every plate (z-index 0 against 1). It may pass behind headings and mounts; it is never drawn over type, and on phones it keeps to the margins.

## Elevation & Depth

Flat stock under a flat grid, with one exception. Depth comes from the navy mat against the cobalt, not from light. The only shadow in the system belongs to the navy mount that carries a screenshot or photo, a long soft drop that lifts it off the sheet like a print laid on paper. The running bar separates by a faint hairline, not a shadow.

### Shadow Vocabulary
- **Mount lift** (`box-shadow: 0 30px 60px -32px rgb(4 6 40 / 0.75)`): navy mounts only (project covers, extra screens, the AI diagram, the About photo, certificate thumbnails).

### Named Rules
**The Mounted Print Rule.** Navy mounts are the only shadowed objects. Buttons, panels, pins and bars stay flat.

## Shapes

Hairline corners (2px) on every rectangle: buttons, mounts, the notes panel, focus rings. Everything numbered or pinned is a true circle with a 1.5 to 2px pen stroke: the JH monogram, brief nodes, callout pins and key letters, the open-for-work bullet. Rules are 1 to 1.5px Faint Pen hairlines. The page line is a round-capped, round-joined stroke (1.6 for drawn legs, 1.4 for lifted legs, 2.4 for the active orange leg); its wraps turn corners on 14px quadratic radii. Registration crosses (22px, 1.5px arms) sit at plate corners. Drawing frames are 1px dashed Soft Pen rectangles with 1px extension lines running outward past each corner.

## Components

### Buttons
Few, direct, and pen-drawn.
- **Shape:** hairline corners (2px).
- **Primary:** orange fill, navy Anybody 800 at width 112 and 1.1rem, 3.25rem tall, 1.75rem side padding. Used for See the work and Email me only.
- **Hover / Focus:** fill to orange-hi and a 2px lift; press drops back. Focus is a 3px Gel Pen White outline at 4px offset. Under reduced motion there is no transition.
- **Outline (fold control, copy address):** transparent with a 1.5 to 2px Gel Pen White border, pen text in Hanken Grotesk 600 to 700, hover fills with 10% pen. The fold control carries a drawn plus that collapses to a minus when open.
- **Quiet link:** the secondary action beside the primary is a bold underlined text link with a Faint Pen underline.

### Navigation
- **Top bar:** circled JH monogram, name with role in Soft Pen, three plain text links (underline on hover), and the open-for-work status at the end.
- **Running bar:** a 3.5rem cobalt strip with a faint bottom hairline that slides down once the hero is passed. It shows the monogram in Anybody at width 140, the current section in Soft Pen, and section links; the current one is Gel Pen White with a 2px underline. On phones the list folds away and the current section's name is a button that opens it as a panel under the bar.
- **Project brief:** the project's Problem and Built callouts as a two-step list. Each step has a Soft Pen label over body text, with a 0.75rem node beside it: open for Problem, inked for Built. A 2px leg of pen joins the two nodes; on an archived project it is lifted (dashed, Soft Pen), like the page line.

### Mounts
- **Background:** Mat Navy, padding clamp(6px, 0.8vw, 12px), 2px corners, the mount lift shadow.
- **Content:** screenshots and photos at full mount width, captioned beneath in Soft Pen 0.9rem.

### Drawing Frame (`.drafted`)
Home project covers, the About photo and certificate thumbnails are drawn as prints on a sheet:
- **Construction line:** a 1px dashed Soft Pen rectangle at 60% opacity, set clamp(6px, 0.9vw, 10px) outside the mount (`--off`).
- **Extension lines:** 1px Soft Pen strokes running clamp(9px, 1.1vw, 14px) (`--ext`) outward from each corner of the construction line, along both edges.
- **Hover:** a linked mount, a project whose "View the project" link is pointed at, or a hovered certificate row steps the frame out 5px (`--off` is a registered `@property`, so it animates), inks it orange at full opacity and lifts the mount 2px, over 0.35s on the system ease. No transition under reduced motion.
- **Certificate thumbnails:** rows sit close together, so the frame stays hidden until the row is hovered or the thumbnail has keyboard focus.

### Dimension Line
Above each home project cover: a 1px Soft Pen line the mount's full width with 11px end ticks, and the screenshot file's real pixel width ("1670 PX") in mono 0.68rem capitals set in a gap on the line. It sits at least 18px plus 1.1rem above the mount so it clears the page line's wrap. It is part of the drawing, not a caption.

### Spec Sheet (Coursework)
The certificates as one table: a 2px Gel Pen White rule at top and bottom, 1px Faint Pen row rules, mono column heads (Certificate, Issuer, Type, Date, Record). Each row holds a small mounted thumbnail linking to the PDF, the title in Anybody (clamp(1.25rem, 1.8vw, 1.6rem), width 116), issuer, type and date in Soft Pen, and a right-aligned Verify link to the issuer's record. Cells top-align on the title's first line, so opening the IBM row's course list (a mono "10 courses" toggle with a drawn plus) grows the row downward. The title cell takes 42% of the width; issuer and type wrap before it does, and dates never wrap.

### Status and Labels
- **Label list:** a two-column definition list (Soft Pen terms, 600-weight values).
- **Status stroke:** a 1.6rem pen stroke before the status value, solid Gel Pen White for live, dashed Soft Pen for archived. An archived project's line leg is drawn dashed too.
- **Placeholder:** a dashed Faint Pen box with a bold "Placeholder:" lead and Soft Pen text, so missing content is never mistaken for real content.

### Callout Pins and Key
Navy circles (1.75rem) with a 2px pen ring and an Anybody 800 number or letter, pinned at percentage coordinates over a mounted image. The matching key lists each pin's term and text. Hovering either side activates the pair: the pin inverts to pen fill with navy text and scales 1.12, the key term underlines, the others dim. Pins appear only when the project is open. A diagram that carries its own numbered steps (the AI pipelines) gets no pins: its key is numbered to match the drawing's steps, so there is one marker system.

### Notes Panel
A Mat Navy disclosure with 1.25rem by 1.5rem padding and a drawn plus/minus marker; body in Soft Pen 0.95rem with bold terms in Gel Pen White.

### The Page Line (signature)
A full-page SVG built from the live layout and rebuilt on every reflow. It starts where the portrait's single stroke ends and visits each marked element in order: wrapping a mount (top, right side, bottom), ticking toward a method pass number, and ending along the email address's baseline. Scrolling draws it to three quarters of the viewport height; the trailing 520px is orange with an orange nib (5px radius, cobalt ring). The nib stays at rest once the line finishes. Under reduced motion the whole line shows drawn, with no orange leg.

### The Plotted Portrait (signature)
A generated single-path ridgeline drawing, stroked 1.6 in Gel Pen White (the page line's drawn-leg weight) with a non-scaling stroke, drawing in over 2.2s on load. It starts at the left shoulder; there is no lead-in stroke from the top edge. Its readout ("Plot 01 · Portrait", line and pass counts) sits beside it in Soft Pen tabular figures.

## Do's and Don'ts

### Do:
- **Do** keep the whole page on gridded Cobalt Stock and put dense material on Mat Navy mounts or panels.
- **Do** letter labels and notes in mono capitals, and frame mounted prints with the dashed drawing frame.
- **Do** reserve orange for the active line leg, its nib and the primary action.
- **Do** show state in the line's own language: solid stroke for live, dashed lifted stroke for archived, circled numbers for indexes.
- **Do** set display type in Anybody 800 or 900 with the width axis above 100.
- **Do** keep the line behind type, and in the margins on phones.
- **Do** mark missing content with the dashed Placeholder treatment.
- **Do** show the fully drawn line, with no animation, under reduced motion; the project fold/open morph is the only other motion.

### Don't:
- **Don't** structure the page with cards or a project-card grid.
- **Don't** set any text in orange, or add a second accent hue.
- **Don't** tilt, tape, rotate or scrapbook mounts or images.
- **Don't** add a light theme.
- **Don't** use monospace as developer costume (code syntax, prompts, terminal styling), set headings or body in mono, or add neon glows.
- **Don't** shadow anything except navy mounts.
- **Don't** draw the page line over text.
- **Don't** add eyebrow text above headings, or draw construction guides behind them; mono capitals belong to labels beside values.
- **Don't** state prices or rates, or add a contact form; contact is a mailto link only.
