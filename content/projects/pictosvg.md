---
title: "PicToSVG"
slug: "pictosvg"
plate: 5
order: 4
draft: false
featured: false

summary: "A web app that turns logos, icons and illustrations into clean, scalable SVGs, with free conversions, accounts and paid plans, built on Next.js with a Python vectorization service."
role: "Founder and developer"
year: "2025-2026"
status: "Live"
type: "Personal"

stack:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - Framer Motion
  - Python
  - FastAPI
  - VTracer
  - OpenCV
  - rembg
  - Supabase
  - Stripe
  - Cloudflare R2
  - Google Cloud Run
  - Vercel

ai: false
aiNote: ""
aiImage:
  src: ""
  alt: ""

links:
  live: "https://www.pictosvg.io/"
  repo: ""
  caseStudy: ""

cover: "/projects/pictosvg/desktop-feature.png"
coverAlt: "PicToSVG home page, with the headline Image to SVG converter for logos, stickers and cut files, a drop zone for images and a traced Green Ridge Landscaping logo"
images:
  - src: "/projects/pictosvg/pricing.png"
    alt: "PicToSVG pricing page comparing the Free, Pro and Max plans, with a monthly or yearly switch"
  - src: "/projects/pictosvg/mobile-feature.png"
    alt: "PicToSVG home page on a phone, with the headline, the drop zone and an example conversion of a mountain badge"

callouts:
  - label: "Problem"
    text: "A quick, uncluttered way to turn raster logos and icons into SVGs, for designers, small businesses and developers."
  - label: "Built"
    text: "A Next.js front end, a Python FastAPI service that traces images with VTracer, and accounts and billing on Supabase and Stripe."
  - label: "Pipeline"
    text: "Upload, optional background removal, vector tracing, then a preview, colour editing and export to SVG, PNG, PDF, EPS or DXF."
  - label: "Result"
    text: "More than 10,000 images converted in its first year, then relaunched with paid plans in December 2026."

measureLead: "Free to convert and preview with no sign-up."
metrics:
  - label: "Images converted in the first year"
    value: "10,000+"
  - label: "Image formats accepted"
    value: "3"
  - label: "Export formats"
    value: "5"
  - label: "Files per batch on the top plan"
    value: "50"
  - label: "Tracing parameters in the API"
    value: "11"
---

## Overview

PicToSVG is a web app that converts PNG, JPG and WebP images into SVGs. I designed it, built it and run it myself. It first launched on September 24, 2025 as a free tool, and on December 12, 2026 I relaunched it with accounts, paid plans, a conversion library and a developer API. The front end is Next.js with TypeScript, and the tracing happens in a separate Python service. The app is aimed at logos, icons and flat illustrations, where a vector version is the useful one.

## The problem

Logos and icons often arrive as raster files, and turning them into something scalable usually means opening a design tool or using a converter site. I set out to build a converter that does one job quickly: drop in a file, see the result, download it. The audience I had in mind was freelance designers, small businesses, developers and anyone who needs a vector logo once in a while. I kept it to logos, icons and illustrations and left photographs alone, because that is where tracing gives clean results.

## What I built

Anyone can drop in images and see the finished SVG without signing up and without a watermark. Files join a queue that converts them one after another, and each result opens in a sheet that shows the SVG on a solid background and at small sizes, with its spec and a download. A switch turns on background removal for images that sit on a solid or busy backdrop, and presets for logos, illustrations and black and white cover most images in one click.

Downloading takes a free account, with Google, GitHub or email sign-in through Supabase. The free plan includes five downloads a month. Pro, Max and a 7-day pass are sold through Stripe Checkout, with the Stripe customer portal for plan changes. Paid plans open the advanced tracing settings, save up to 20 presets, keep every conversion in a library, and add a colour editor that can recolour, merge or remove colours with undo. The top plan adds PDF, EPS and DXF export, cut files for Cricut and Silhouette with one layer per colour, ZIP downloads of up to 50 files, and an API with keys managed from the account page. An invite link earns extra downloads when a friend signs up.

## Technical notes

- The front end and the tracing service are separate. The Next.js app talks to a FastAPI service that runs on Google Cloud Run, and the SVG stays on the server until a counted download, so the browser only receives a PNG preview.
- Tracing uses VTracer's Python bindings with eleven parameters, including color mode, stacked or cutout layering, spline or polygon curves, speckle filtering and color precision. For logos, a flat colours step snaps anti-aliased edge pixels to the artwork's real colours before tracing, and the finished SVG groups its paths into one layer per colour so design tools show them as layers.
- Background removal has several strategies: a corner-sampling color match, the rembg neural network and OpenCV's GrabCut, with each falling back to a simpler one if it fails.
- Monthly download allowances live in Postgres functions in Supabase, and a Stripe webhook keeps each account's plan in step with billing. Plan limits are defined once on each side and a test fails if the two copies drift apart.
- Each server runs one heavy job at a time and serves waiting jobs in plan order, so paid plans go first when it is busy. Memory tuning keeps a 5,000 px conversion inside a 2 GB instance.
- Originals and results are stored in Cloudflare R2, with a row for each conversion in Supabase. Sign-in and contact emails go through Resend, and the front end runs on Vercel with Vercel Analytics.

## Outcome

PicToSVG converted more than 10,000 images in its first year as a free tool with no sign-up. The December 2026 relaunch turned it into a product with a business model: conversion and preview stay free, and downloads, extra formats and the API are what people pay for. The project covers a full product from interface to infrastructure: a typed React front end, a Python processing service, authentication, subscription billing, cloud storage, transactional email and a deployment on two platforms.

## What I'd do next

Move the API's rate limit from each server instance to a shared store, so the limit holds however many instances are running. Today each instance counts requests on its own, which is enough to stop a runaway script but not a determined one.
