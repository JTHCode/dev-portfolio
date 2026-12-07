---
title: "PCFinder"
slug: "pcfinder"
plate: 2
order: 1
draft: false
featured: true

summary: "PCFinder is an AI-powered buying guide: OpenAI models write follow-up questions on the fly, turn each shopper’s budget, everyday tasks, and preferences into a structured search plan, and rank real laptops and desktops into a personalized shortlist."
role: "Founder and developer"
year: 2026
status: "Live"
type: "Personal"

stack:
  - Next.js App Router
  - React
  - TypeScript
  - Tailwind CSS
  - OpenAI Responses API
  - Amazon Creators API
  - Neon Postgres
  - Vercel
  - PostHog

ai: true
aiImage:
  src: "/projects/pcfinder/pcfinder-pipeline.png"
  alt: "PCFinder pipeline: adaptive quiz, OpenAI search plan, Amazon lookup, server-side verification and ranking, shortlist"
aiNote: "OpenAI models write personalized follow-up questions, turn quiz answers into a structured product search plan, and help rank the final products against those answers."
aiCallouts:                     # lettered dots on the pipeline diagram; wording taken from the diagram itself
  - label: "Adaptive quiz"
    text: "Seven fixed questions, then four follow-ups OpenAI writes from the first answers."
    at: [0.9, 17]
  - label: "Plan and look up"
    text: "OpenAI turns the answers into a search plan while the Neon catalog is read in parallel."
    at: [20.8, 17]
  - label: "Amazon lookup"
    text: "The Amazon Creators API fills gaps only when catalog coverage is thin."
    at: [40.5, 17]
  - label: "Verify and rank"
    text: "Server-side checks filter candidates before a deterministic rank and an optional reranker."
    at: [59, 17]
  - label: "Shortlist"
    text: "A top pick plus up to four alternatives, each with its Amazon link and specs."
    at: [79.5, 17]

links:
  live: "https://www.pcfinderquiz.com/"
  repo: ""
  caseStudy: ""

cover: "/projects/pcfinder/desktop-landing-page.png"
coverAlt: "Desktop landing page screenshot"
images:
  - src: "/projects/pcfinder/desktop_results.png"
    alt: "Desktop results page screenshot"
  - src: "/projects/pcfinder/mobile-personalized-question.png"
    alt: "Personalized question mobile screenshot"
  - src: "/projects/pcfinder/pcfinder-pipeline.png"
    alt: "Architecture pipeline diagram"

callouts:
  - label: "Problem"
    text: "Shoppers know what they need to do and what they can spend, but comparing hardware configurations takes time."
    at: [47.5, 39.5]
  - label: "Built"
    text: "An 11-question adaptive quiz and a recommendation pipeline grounded in Amazon listings."
    at: [45.5, 73]
  - label: "Result"
    text: "A live shortlist shows a lead recommendation, alternatives, and specifications."
    at: [74, 91.3]

measureLead: "About half of all results pages end in a click through to Amazon."
metrics:
  - label: "Results pages that lead to an Amazon click"
    value: "50.6%"
    home: true
  - label: "Quiz starts that lead to an Amazon click"
    value: "39.2%"
  - label: "Quiz completion rate"
    value: "84.2%"
    home: true
  - label: "Clicks through to Amazon, first 30 days"
    value: "1,884"
    home: true
  - label: "Fresh recommendation lists delivered, first 30 days"
    value: "2,217"
---

## Overview

I founded and built PCFinder for people who know what they need their next computer for but are unsure which laptop or desktop to buy. The free quiz turns those needs into a personalized list of products, with buying guides and a GPU comparison tool for shoppers who want to research further.

## The problem

A student may know which apps they need to run and how much they can spend. They may have no idea how to compare two listings with different processors, graphics, or memory. PCFinder starts with the decisions shoppers can make and uses those answers to narrow the options.

## What I built

The responsive quiz asks seven introductory questions and generates four follow-ups based on the answers. Shoppers can go back, skip a question, or resume after refreshing the tab. The results show a lead recommendation and alternatives, with listed prices, specifications, and links to Amazon.

I built the quiz and results interfaces in Next.js and TypeScript, integrated OpenAI and Amazon on the server, and deployed the site on Vercel. PostHog tracks the flow from quiz entry through recommendation loads and outbound product clicks.

## Technical notes

- Fixed and generated questions share typed, reusable input components. Editing an introductory answer invalidates the old follow-ups so the quiz can regenerate them from the updated context.
- The server validates the model’s search plan and checks Amazon listing evidence against the shopper’s budget and requirements. A Neon Postgres catalog lets the pipeline reuse recent listings and search or refresh offers when more evidence is needed. Incomplete or conflicting specifications stay marked for verification.
- Mock providers let the quiz and results flow run without paid API calls for testing. Automated coverage includes exact budget handling, duplicate configurations, expired offers, and mobile and desktop browser flows.

## Outcome

PCFinder is live, averaging over 4,500 unique visitors a month while successfully generating profits from Amazon affiliate commissions.
