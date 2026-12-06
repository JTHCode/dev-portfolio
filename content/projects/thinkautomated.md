---
title: "ThinkAutomated"
slug: "thinkautomated"
plate: 3
order: 2
draft: false
featured: true

summary: "An AI-powered editorial platform that automates research, article generation, imagery, and publishing for an AI and automation news site."
role: "Founder and developer"
year: "2025-2026"
status: "Archived"
type: "Personal"

stack:
  - Next.js
  - React
  - TypeScript
  - Python
  - Tailwind CSS
  - Contentlayer / MDX
  - Jinja2
  - Replicate API
  - OpenAI GPT-5
  - GitHub Actions
  - Vercel

ai: true
aiImage:
  src: "/projects/thinkautomated/thinkautomated-architecture.svg"
  alt: "ThinkAutomated architecture: scheduled triggers, Python article and news pipelines, image generation, MDX assembly, GitHub, Contentlayer and Next.js build"
aiNote: "Web-enabled GPT-5 researches and writes structured news content; Replicate image models generate article visuals and thumbnails."
aiCallouts:                     # lettered dots on the architecture diagram; wording taken from the diagram itself
  - label: "Triggers"
    text: "GitHub Actions run the evergreen and news pipelines daily, with a local CLI as backup."
    at: [1.2, 17.1]
  - label: "AI orchestration"
    text: "GPT-5 writes evergreen articles; GPT-5 with live web search writes the daily news."
    at: [11.6, 17.1]
  - label: "Content assembly"
    text: "Seedream 4 and FLUX.1 Dev make the images; a formatter builds MDX with SEO front matter."
    at: [53.2, 17.1]
  - label: "Publishing"
    text: "Automated commits land in one GitHub repo, which works as the CMS."
    at: [71.6, 17.1]
  - label: "Website"
    text: "A Next.js build turns the files into article, news and category pages."
    at: [86.8, 17.1]

links:
  live: ""
  repo: ""
  caseStudy: ""

cover: "/projects/thinkautomated/desktop_home_page.png"
coverAlt: "Screenshot of home page"
images:
  - src: "/projects/thinkautomated/mobile_news_article.png"
    alt: "Mobile screenshot of news article"
  - src: "/projects/thinkautomated/article_list_screenshot.png"
    alt: "List of article thumbnails"
  - src: "/projects/thinkautomated/content_layer_schema.png"
    alt: "Content layer schema"
  - src: "/projects/thinkautomated/thinkautomated-architecture.svg"
    alt: "Automation architecture diagram"

callouts:
  - label: "Problem"
    text: "Producing timely editorial content requires repetitive research, writing, formatting, and asset preparation."
    at: [24, 11.5]
  - label: "Built"
    text: "A Python orchestration engine connected to a custom Next.js editorial website through structured MDX files."
    at: [2.3, 19.5]
  - label: "AI workflow"
    text: "Web-enabled research, schema-constrained generation, follow-up stories, and automated imagery."
    at: [21.5, 57]
  - label: "Result"
    text: "Automated GitHub commits contain complete news articles and their associated image assets."
    at: [15, 65.5]

measureLead: "Seven article formats, written and illustrated by three AI models."
metrics:
  - label: "Total articles"
    value: "215"
  - label: "Supported article formats"
    value: "7"
  - label: "AI-generated visuals"
    value: "576"
  - label: "Integrated AI models"
    value: "3"
---

## Overview

ThinkAutomated is an AI-powered editorial platform built to deliver news, insights, and practical articles about artificial intelligence and automation. I developed a Python content-generation engine alongside a custom Next.js publication, connecting AI research, writing, image generation, and web-ready content through a file-based publishing architecture.

## The problem

Keeping a technology publication current involves more than generating article text. Each story needs relevant research, consistent formatting, metadata, imagery, and a way to reach the website. I wanted to automate those recurring steps without requiring a manually assembled page for every new article or coupling the website directly to an AI generation request.

## What I built

The platform consists of two connected systems: a Python automation engine and a TypeScript/React editorial website. The engine selects topics from a rotating keyword pool and renders reusable Jinja2 prompts for different article formats, including reviews, comparisons, how-to guides, listicles, and informational articles.

For the news workflow, GPT-5 with web search enabled produces a structured industry briefing and identifies stories for standalone coverage. The pipeline generates those follow-up articles, creates editorial images with Seedream 4 and thumbnails with FLUX.1 [dev] through Replicate, and serializes content and metadata into MDX files.

The Next.js frontend consumes those files through Contentlayer, presenting news, feature articles, category navigation, and a monochrome, Swiss/brutalist-inspired editorial layout. A build-time media script organizes generated images by article slug, while GitHub Actions provides scheduled generation and a CI configuration for the Python and frontend code. The application is configured for deployment on Vercel.

## Technical notes

- **Structured AI output:** Defined JSON schemas for news briefings and individual stories, including required metadata, article body, image prompts, and keywords. The briefing generator checks the returned response before passing it to downstream steps.
- **Multi-stage editorial orchestration:** A briefing identifies follow-up headlines, which become inputs to separate web-enabled generation calls. Image prompts produced by the language model are then passed to dedicated image-generation models.
- **File-based content contract:** Separated the content engine from the presentation layer using MDX front matter and Contentlayer document schemas. Stable slugs connect generated content, article routes, and media files without requiring a dedicated publishing API.
- **Automated discovery metadata:** Implemented topic rotation, descriptive front matter, slug generation, category mapping, and a sitemap populated from article and news content.
- **Build and quality tooling:** Configured a prebuild media-copy and content-generation step for Contentlayer, plus GitHub Actions checks using Playwright, pytest, linting, and production builds. Storybook supports isolated frontend component development.

## Outcome

Built an end-to-end AI editorial automation platform that produced 215 articles and 576 custom visuals, totaling 791 generated content assets. The system integrates live web research, structured AI generation, dynamic imagery, and automated publishing workflows, achieving complete image and thumbnail coverage across its entire article library.

The result demonstrates end-to-end integration of AI services, backend orchestration, structured content, frontend development, and automated publishing infrastructure.

## What I'd do next

Introduce an editorial approval and source-validation stage, along with automated checks for broken citations and duplicate coverage. Add per-run monitoring for generation costs, latency, and failures to make the pipeline easier to operate at scale.
