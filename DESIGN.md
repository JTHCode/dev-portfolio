---
name: Josh Hurlburt
description: A natural-history plate book where the developer is the specimen.
colors:
  field: "#173528"
  field-deep: "#0f261c"
  line: "#ece7d8"
  line-dim: "rgb(236 231 216 / 0.3)"
  platemark-outer: "rgb(236 231 216 / 0.5)"
  platemark-inner: "rgb(236 231 216 / 0.2)"
  muted: "#afc0ae"
  ochre: "#d9a650"
  ochre-dim: "rgb(217 166 80 / 0.42)"
  wash-moss: "#1b3b2b"
  wash-teal: "#163a38"
  wash-olive: "#283a22"
  wash-slate: "#192f34"
  tint-sage: "#9cc09a"
  tint-teal: "#79b3b0"
  vermilion: "#ee5530"
  vermilion-hi: "#f46d4b"
  ink: "#0c1f16"
typography:
  display:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.75rem, min(1rem + 3.2vw, 7svh), 5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.012em"
  headline:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.3rem, 1.5rem + 2.4vw, 3.7rem)"
    fontWeight: 400
    lineHeight: 1.02
  headline-side:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.3rem, 1.4rem + 1.9vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.02
  plate-numeral:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.6rem, 1.6rem + 2.6vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 0.75
  statement:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.7rem, 1rem + 2.3vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 400
  caption:
    fontFamily: "IM Fell English, Iowan Old Style, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 400
  lede:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    fontFeature: "tnum, lnum"
rounded:
  none: "0px"
  btn: "2px"
  round: "50%"
spacing:
  platemark: "clamp(10px, 1.4vw, 20px)"
  plate-pad: "clamp(22px, 4.4vw, 76px)"
  inner-rule: "6px"
  sm: "0.75rem"
  md: "1.5rem"
  lg: "2.5rem"
  xl: "3.5rem"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.ink}"
    rounded: "{rounded.btn}"
    padding: "0 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-hi}"
  button-outline:
    textColor: "{colors.line}"
    rounded: "{rounded.btn}"
    padding: "0 0.9rem"
    height: "2.5rem"
  link-quiet:
    textColor: "{colors.line}"
    padding: "0.6rem 0"
  plate:
    backgroundColor: "{colors.field}"
    rounded: "{rounded.none}"
    padding: "{spacing.plate-pad}"
  running-bar:
    backgroundColor: "{colors.field-deep}"
    textColor: "{colors.line}"
    height: "3rem"
  specimen-label:
    textColor: "{colors.line}"
    padding: "0.4rem 1.1rem"
    width: "24rem"
  mount:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    padding: "10px"
  key-item:
    textColor: "{colors.line}"
    padding: "0.75rem 0 0.8rem"
  key-item-active:
    backgroundColor: "rgb(236 231 216 / 0.05)"
---

# Design System: Josh Hurlburt

## Overview

**Creative North Star: "The Specimen Plate"**

The site is a natural-history plate book and its author is the specimen. It is hand-coloured: each plate is laid in its own green wash over paper grain, a muted ochre picks out the book's furniture, off-white does the line work, the platemarks and the set text; a single vermilion marks what you can act on and what is currently lit. Every section after Fig. 1 is a numbered plate: a double-ruled platemark, a running head across its top ending in a large roman numeral ("Plate II"), and a "Fig. N." heading. Its facts are keyed to the figure with small dots, horizontal hairline leaders and lettered entries (a., b., c.).

Density is a printed plate's: generous margins inside each platemark, a narrow column of set text beside a large figure that breaks the platemark and runs to the edge of the screen, then an outcome set as a large serif statement, a row of tipped-in prints, and a record (measurements, composition, notes). The engraved serif carries titles, numerals, figure numbers, captions, key letters and statements; the grotesk carries everything a reader has to scan. Screenshots, diagrams and photographs are tipped-in prints on an off-white mount, never floating cards.

Rejected by the brief: the developer-portfolio default of a split hero with a headshot, a stats strip and a grid of project cards; diagonal leaders or hatching, glow and neon.

**Key Characteristics:**
- Hand-coloured: every plate sits in its own green wash (moss, teal, olive, slate) with a warm bloom and a cool pool, over a fine paper grain; the deep field shows between plates.
- Double-ruled platemarks: a 1px outer line at 50% off-white and a fine inner line 6px inside at 20%.
- Book furniture: a running head and roman plate numeral on every plate, a colophon to close.
- Callouts: vermilion dot, horizontal hairline leader, lettered serif label, mirrored in a lettered key; dense diagrams carry lettered dots only.
- Engraved serif for naming, numbering and statements; grotesk with tabular figures for reading.
- Prints on an off-white mount with a soft drop shadow are the only lifted objects.

## Colors

Watercolour over an engraving: a family of dark greens laid plate by plate, off-white line work, a muted ochre for the book's furniture, and one hot vermilion held in reserve.

### Primary
- **Specimen Vermilion** (`vermilion`): callout dots and Method band dots, the primary button, and the lit state (active leader, active key rule, active label underline, current plate in the running bar, link and control hover). Never used as text colour on the field.
- **Lit Vermilion** (`vermilion-hi`): hover fill of the primary button only.

### Secondary
- **Plate Ochre** (`ochre`): the furniture of the book, never an action. Plate numerals, "Fig. N." marks, key and callout letters, specimen-label field names, the "Outcome." lead, the "Measurements" caption and measurement values, and the running-bar numerals. 5.5:1 or better on every wash, so it may be set as text.
- **Ochre Hairline** (`ochre-dim`): the specimen-label frame and row rules, the outcome rule, the colophon double rule and the running-bar rule. A 7% ochre fill tints the specimen label as a card of older paper.

### Plate Washes
Each plate sets `--wash` (base), `--bloom` (a warm or cool radial wash, placed with `--bloom-at`) and `--pool` (a dark radial pool, `--pool-at`), over an SVG paper grain at 7%.
- **Moss** (`wash-moss`): Fig. 1 and the contact plate, the bookends, with an ochre bloom behind the sitter (moved low on stacked layouts, where the portrait sits low).
- **Teal** (`wash-teal`): project plates in odd positions, with a teal bloom.
- **Olive** (`wash-olive`): flipped project plates, with an ochre bloom.
- **Slate** (`wash-slate`): the Method plate, with a sage bloom.
- **Method tints** (`ochre`, `tint-sage`, `tint-teal`, `line`): one pigment per stage band; the band's border, a 14% fill and its engraving texture are drawn in it.

### Neutral
- **Botanical Field** (`field`): the default plate wash and browser theme colour.
- **Deep Field** (`field-deep`): the page behind the plates (the gutters and the colophon), the running bar, the scrollbar track, and the dark halo stroke behind leaders so they read over screenshots.
- **Plate Off-White** (`line`): body text, headings, dot rings, engraving textures, the mount and print paper, focus outline.
- **Platemark Outer** (`platemark-outer`): the outer platemark line.
- **Platemark Inner** (`platemark-inner`): the fine inner platemark line, 6px inside the outer.
- **Platemark Hairline** (`line-dim`): running-head rule, key rules, measurement-table dotted rules, placeholder borders, resting link underlines.
- **Lichen Grey-Green** (`muted`): metadata, captions, running-head text, callout labels at rest, table row labels, placeholder text.
- **Ink** (`ink`): text on vermilion and on the off-white mount; the dark ring around dots.

### Named Rules
**The Reserved Vermilion Rule.** Vermilion marks only the primary action, callout dots and the lit or current state. If it appears anywhere at rest beyond those, it is wrong.

**The Furniture Is Ochre Rule.** Ochre names and numbers (numerals, Fig. marks, letters, figures, frames); it never marks an action, a hover or the lit state. Those stay vermilion.

**The Wash Per Plate Rule.** Colour comes in as whole-plate washes, never as tinted cards or coloured boxes inside a plate. A new plate takes the next wash in the sequence; keep body text off-white on all of them.

**The Underline, Not Red Text Rule.** Vermilion fails contrast as text on the field, so a lit label stays off-white and gains a 1.5px vermilion underline instead.

## Typography

**Display Font:** IM Fell English (with Iowan Old Style, Georgia, serif), regular and italic, weight 400 only.
**Body Font:** Schibsted Grotesk (with system-ui, sans-serif).

**Character:** An engraved, slightly irregular book face names and numbers things; a crisp contemporary grotesk does the explaining. The contrast is the plate book itself: engraver's lettering over a typeset key.

### Hierarchy
- **Display** (400, clamp 2.75rem to 5rem sized by the smaller of width and height, line-height 1, max 17ch): the Fig. 1 promise only, so the whole hero fits one laptop screen. Stacked layouts use clamp 2.5rem to 4.2rem.
- **Headline** (400, clamp 2.3rem to 3.7rem, line-height 1.02): plate titles. In a project's side column it caps at 3rem so the longest name fits one line. The leading "Fig. N." is set at 0.5em, italic, in ochre, so the name reads first. The contact plate runs larger (up to 4.4rem, 14ch).
- **Plate numeral** (400 roman, clamp 2.6rem to 4.2rem, line-height 0.75): the "II", "III" at the right end of each running head, after an italic "Plate".
- **Statement** (400, clamp 1.7rem to 3rem, line-height 1.1, max 30ch): the "Outcome." pull line on project plates, the imprint in the colophon (italic, up to 3.2rem) and, smaller (1.5rem to 2rem, 22ch), the plain sentence that leads a measurements table.
- **Title** (400, 2rem): Method stage names.
- **Caption** (400 italic, 1.05rem to 1.2rem, muted): figure captions, running-head text, "Measurements", "Composition.", label-card field names.
- **Lede** (400, 1.15rem, max 46ch): the first paragraph under a heading.
- **Body** (400, 1rem at a 17px root, line-height 1.55, 58 to 68ch): key entries, notes and running text; lead terms in 600.
- **Label** (400, 0.95rem): label-card values, table row labels and measurement values (values at 600, tabular).

Body copy, list items, captions and label values set `text-wrap: pretty` so no paragraph ends on one word; headings balance.

### Named Rules
**The Fig. Numbering Rule.** Every plate is "Plate N" in its running head and "Fig. N." in its heading, with the same number. Its figures take letters in reading order: the cover is "Fig. Na.", the prints follow, and a pipeline diagram is always the last letter. Numbering is sequential down the page.

**The Tabular Digits Rule.** Measurement values are tabular and lining, but the comma and full stop stay proportional so the grotesk's wide tabular punctuation does not gap the numbers. Prose and hostnames stay proportional.

## Layout

The page is a single column of plates separated by the platemark inset (10px to 20px), which is also the outer margin; each plate pads its content by 22px to 76px and opens with its running head. A slim running bar is fixed to the top once Fig. 1 has scrolled away, so in-page jumps leave 4rem of scroll padding.

**Fig. 1.** From 1280px the portrait is a column of its own, exactly one screen tall, rising into the plate's top padding and bleeding past the right platemark; the promise column keeps 17rem clear for the leader labels. From 768px to 1279px it is a two-column grid: masthead, index, headline and actions run across (from 1000px the headline and actions keep to the left column), and the portrait sits right beside the intro, caption and lettered key. Below 768px everything stacks: promise, actions, portrait, caption, key, then the intro.

**Project plates** start folded (see Folding Plate). Folded, from 1100px, a plate is a spread: the side column (title, intro, specimen label, fold control) at one edge and a 36rem column at the other holding the cover as a plain print and the outcome beneath it; below 1100px it stacks title, intro, label, the cover centred at 85% (max 30rem), outcome and fold control. Open, from 1100px the top of a plate is a 19 to 23rem side column (heading, specimen label, lettered key) beside the cover, with a 10rem gutter the leaders and labels occupy. The cover runs through the platemark to the edge of the screen; plates alternate sides. Below the top come the outcome statement, a row of prints scaled to one shared height (phone screenshots stay at phone width), the pipeline diagram at full plate width with its key in a row beneath, and a two-column record. Below 1100px the side column dissolves: heading, cover, key, then the rest, with phone prints capped at 16rem.

**Method.** One drawing across the plate width, four equal bands, with the four stages set in columns directly under their bands; on phones the stages stack.

Vertical rhythm inside a plate steps through 1rem, 1.5rem, 2.25rem, 2.5rem, 3rem and 3.5rem gaps, with 3rem to 5.5rem between the parts of a project plate. Breakpoints: 768px, 900px (running bar collapses), 1000px, 1100px, 1280px.

## Elevation & Depth

The field is not flat but it is not lifted either: each plate's wash pools darker in one corner and blooms lighter in another, as watercolour does, over a faint paper grain. Plates are drawn, not lifted: two hairlines are their only edge. Depth exists for one class of object, the tipped-in print (project covers, screenshots, pipeline diagrams, the contact portrait), which sits on off-white paper with a soft, low drop shadow, as if pasted onto the page. The running bar is a deeper green band with a hairline under it, not a shadow.

### Shadow Vocabulary
- **Tipped-in print** (`box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.65)`): under every mounted print.
- **Mount ring** (`box-shadow: 0 0 0 6px var(--line)`): the 6px off-white mount around covers and diagrams, combined with the print shadow.
- **Dot ring** (`box-shadow: 0 0 0 1.5px var(--ink)`): the ink outline that keeps a vermilion dot legible over a screenshot. It is a drawn ring, not depth.

### Named Rules
**The Only Prints Lift Rule.** Nothing but a mounted print casts a shadow. Text, buttons, keys, labels, plates and the running bar stay flat.

## Shapes

Rectilinear plates with square corners and double hairline frames; the specimen label repeats the double frame at 3px. Circles are the one recurring curve: the monogram ring, callout dots and their rings, the Method band dots, and the "open for work" marker (a ring with a filled centre). Buttons have a barely softened 2px corner. Leaders are strictly horizontal straight lines, and engraving textures are stipple, vertical rules, horizontal rules and grid only.

## Components

### Buttons
Plain and printed: a solid block of ink on vermilion.
- **Shape:** near-square (2px radius), 3rem tall, 1.5rem side padding.
- **Primary:** vermilion fill, ink text, grotesk 600 with 0.01em tracking. One per screen region: "See the work" in Fig. 1, "Email me" in the contact plate.
- **Hover / Focus / Active:** fill shifts to Lit Vermilion; active presses down 1px; focus is the global 2px off-white outline at 3px offset.
- **Outline (Copy address):** transparent with a hairline border, 2.5rem tall; border turns vermilion on hover. Its label changes to "Copied", and a muted status line under the address says what happened, including when copying is blocked.
- **Quiet link:** a secondary action sits beside the primary as underlined text (500 weight), never a second filled button.

### Links
Underlined in off-white at 30% with a 0.28em offset; on hover the underline turns vermilion. Index and running-bar links drop the underline and gain a bottom rule on hover.

### Navigation
- **Masthead:** the top rule of Fig. 1: a circular JH monogram in the serif, name and role, then an inline index (Work, Method, Contact) and a muted "Open for work" marker. It wraps on narrow screens; there is no hamburger.
- **Running bar:** fixed, 3rem, deep field with a hairline under it. It slides in once Fig. 1 is off screen and is inert while hidden. It holds the JH ring (back to Fig. 1), the current plate ("Plate III ThinkAutomated", announced politely), and links to every plate with numeral and name; the current one carries a vermilion rule. Below 900px it keeps only the current plate and Contact. Under reduced motion it appears without sliding.

### Running Head and Plate Numeral (signature)
Book furniture across the top of every plate: italic serif "J. Hurlburt, specimens of work" at left (hidden on narrow screens), the plate's name centred, and "Plate" with a large roman numeral at right, over a hairline rule. Decorative (hidden from assistive tech), since the heading carries the same name.

### Specimen Label
The herbarium card for a project: an ochre double-ruled box on a 7% ochre tint (max 24rem) of rows with italic serif ochre field names (Role, Year, Status, Type, Live at) in a 5.25rem column and grotesk values, dotted hairlines between rows. The live site link lives here.

### Callout Specimen (signature)
A figure with absolutely placed marks. Each mark is a 9px vermilion dot with an ink ring inside a 19px off-white ring; a horizontal hairline leader (1px off-white over a 3.5px deep-field halo) runs from the dot to a label in the gutter: italic serif letter in ochre, serif term in muted, and on Fig. 1 a full off-white fact line. Dots sit on a feature of the image and their leaders run through clear rows of it, never across its art. Leaders draw outward once (1.1s, ease-out-expo `cubic-bezier(0.16, 1, 0.3, 1)`, staggered 140ms) when the figure enters view; under reduced motion or without JS they are simply present.
- **Lit state** (hover or tap on a mark or its key entry): the lit mark's ring scales 1.3 and turns vermilion, its leader turns vermilion at 2px, its label goes full off-white with a 1.5px vermilion underline, and every other mark in the plate dims to 30%.
- **Lettered variant:** below 1100px, and always on dense diagrams, leaders and labels are dropped; dots grow to 22px and carry their italic letter in ink. A pipeline diagram runs at full plate width with its dots beside the diagram's own stage headers and its key in a row of columns beneath, plus a link to open it full size.

### Lettered Key
An ordered list paired with the figure: a 1.75rem column for the italic serif letter, then a 600-weight term and its sentence, hairline rules between entries. Entries are not tab stops; their text is the content. When lit, an entry's top rule becomes 2px vermilion, the row takes a 5% off-white wash; the other entries dim to 45%. One entry per plate is lit at a time, shared with the figure.

### Method Section
One project drawn in section: a bar of four equal outlined bands, each hand-coloured in its own pigment (ochre, sage, teal, off-white) with a 14% fill and its engraving texture (stipple, vertical rules, horizontal rules, grid) drawn in the same pigment at 60%, each with a 26px vermilion dot lettered a to d on its top-left corner. Hovering a stage lights its band to full strength and dims the others.

### Measurements
A plain-language serif sentence first ("About half of all results pages end in a click through to Amazon."), then the table: captioned "Measurements" in italic serif, an ochre caption, muted row labels left, 600-weight tabular values in ochre right, dotted hairline rules between rows, max 34rem.

### Mounted Print
Screenshots, diagrams and photos sit on off-white paper (6px to 12px border) with the tipped-in print shadow and an italic serif caption ("Fig. 2b."). Linked mounts open the full image and rise 3px on hover.

### Folding Plate (signature)
Project plates open folded, showing only what decides interest: title, intro, specimen label, the cover as a smaller print without callouts, and the outcome. The fold control is an outlined button (3rem, off-white hairline, 6% off-white fill, vermilion border on hover) with a drawn plus that closes to a minus: "Open the full plate" / "Fold the plate", `aria-expanded`, with a muted line under it saying what opening adds ("Inside: the keyed cover, 2 more prints, the AI pipeline, measurements and notes."). A second "Fold the plate" closes the open plate's foot and hands focus back to the top control. Folded content stays in the page as `hidden="until-found"`, so find-in-page reaches it and opens the plate.
- **Motion:** a view transition. Opening (0.6s, ease-out-expo): the cover, outcome and fold control morph to their open places, the plates below slide down as whole pieces, the opened content unrolls downward from the folded plate's bottom edge, and the cover's leaders draw in again. Folding near the plate's head reverses it in 0.45s. Folding from the foot, where the page must jump back to the head, does not morph: the open view lifts 2.5rem and fades while the folded plate settles in from below. Below 1100px the letter key sits after the fold control, so opening always unrolls below it. Reduced motion skips the transition and fades the opened content in; browsers without view transitions switch instantly.

### Placeholder
Missing content shows as a dashed hairline box with a muted "Placeholder:" lead and a short note of what belongs there, lighter than any real link.

### Colophon
The tail-piece after the last plate: a short ochre double rule, a large ochre JH ring, the imprint "J. Hurlburt del. et fecit, {year}." in italic serif (up to 3.2rem), one muted line on the typefaces and build, and "Back to Fig. 1".

## Do's and Don'ts

### Do:
- **Do** give every new plate a double-ruled platemark, a running head with its roman numeral, and a "Fig. N." serif heading with the number set small in ochre, and the next plate wash.
- **Do** key facts to a figure with dot, horizontal leader and lettered key, route leaders through clear rows of the image, and keep the key as the narrow-screen fallback.
- **Do** show the lit state as off-white text with a vermilion underline, and dim the siblings.
- **Do** set screenshots, diagrams and photos as mounted prints on the off-white paper, lettered in reading order.
- **Do** use tabular lining figures for measurement values, with proportional punctuation.
- **Do** mark missing content with a dashed placeholder rather than inventing it.

### Don't:
- **Don't** set vermilion text on the field; it fails contrast.
- **Don't** use ochre for actions, hovers or the lit state, add a third accent, or bring in a light theme.
- **Don't** colour boxes or cards inside a plate; colour arrives as the whole plate's wash.
- **Don't** draw diagonal or curved leaders or hatching, or add glow or neon to any line.
- **Don't** put shadows on anything except mounted prints.
- **Don't** make callouts or key entries tab stops; their text is already readable.
- **Don't** show a project plate open by default, or hide its title, label, cover or outcome behind the fold.
- **Don't** fall back to a split hero with a headshot, a stats strip or a grid of project cards.
