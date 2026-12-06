---
# TEMPLATE: copy this file to content/projects/<slug>.md, put images in public/projects/<slug>/, and replace every value.
# Files starting with "_" are ignored by the site. Delete these comments in real files.

title: "Project name"
slug: "project-name"            # its page: /work/project-name; must be unique
plate: 2                        # Fig. number on the page; Fig. 1 is the portrait
order: 1                        # sort order on the Work page (and home page), lowest first
draft: true                     # true = hidden everywhere; set false to publish
featured: false                 # true = also on the home page; the home page shows at most two

summary: "One sentence: what it is and who it is for."
role: "Solo developer"          # e.g. Solo developer, Lead developer, Contract developer
year: 2025                      # or "2024-2025"
status: "Live"                  # Live | In progress | Archived | Private (client work)
type: "Client work"             # Client work | Personal | Open source | Internal tool

stack:                          # real tech only; this renders as the plate's callout list
  - React
  - TypeScript
  - Python
  - SQL

ai: false                       # true = also shown on the AI work plate
aiNote: ""                      # if ai is true: one honest line on what the AI part does
aiImage:                        # optional: pipeline diagram, shown full width at the foot of the plate
  src: ""
  alt: ""
aiCallouts:                     # optional: lettered dots on that diagram, read by a key below it
  - label: "Stage name"
    text: "What happens at this stage, in one line."
    at: [5, 20]                 # [x%, y%] on the diagram; put the dot beside a stage header, clear of text

links:
  live: ""                      # leave empty if none
  repo: ""
  caseStudy: ""

cover: "/projects/project-name/cover.png"   # large screenshot for the plate
coverAlt: "Describe what the screenshot shows"
images:                         # extra screenshots, shown on the project page
  - src: "/projects/project-name/screen-2.png"
    alt: "Describe what it shows"

# Callouts: the short labelled leaders on the plate, 3 to 5 max.
# Write only things that are true and that you can back up.
callouts:
  - label: "Problem"
    text: "What was broken or missing, in one line."
    at: [30, 20]                # dot position on the cover, [x%, y%]; keep dots 12%+ apart vertically
  - label: "Built"
    text: "What you built, in one line."
  - label: "Result"
    text: "A real outcome. Delete this callout if you have no honest result."

# Metrics: ONLY real, verifiable numbers. Delete the whole block if you have none.
# Never estimate. A plate without numbers is better than one with invented ones.
measureLead: ""                 # optional: one plain sentence that leads the measurements table
metrics:
  - label: "Example: page load"
    value: "replace with real value"

# Testimonial: ONLY a real quote you have permission to use. Delete otherwise.
testimonial:
  quote: ""
  name: ""
  role: ""
---

## Overview

Two or three sentences. What is this, who uses it, and what was your part in it.

## The problem

What the client or user needed. Keep it concrete: the situation before you started.

## What I built

The solution in plain language, end to end. Mention the parts you owned:
front end, back end, data, deployment, and any AI features.

## Technical notes

Short, specific details recruiters like: architecture choices, a hard problem you
solved, performance or testing work. Bullets are fine.

- Decision or challenge 1, and what you did about it
- Decision or challenge 2

## Outcome

What changed because of the work. Real results only. If you have none yet, say what
shipped and what you learned instead.

## What I'd do next

Optional. One or two lines on what you would improve. It shows judgment.
