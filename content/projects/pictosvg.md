---
title: "PicToSVG"
slug: "pictosvg"
plate: 5
order: 4
draft: false
featured: false

summary: "A free web app that turns logos, icons and illustrations into clean, scalable SVGs, built on Next.js with a Python vectorization service."
role: "Founder and developer"
year: "2025-2026"
status: "Archived"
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
  - Cloudflare R2
  - Railway
  - Vercel

ai: false
aiNote: ""
aiImage:
  src: ""
  alt: ""

links:
  live: ""
  repo: "https://github.com/JTHCode/PicToSVG"
  caseStudy: ""

cover: "/projects/pictosvg/desktop-feature.png"
coverAlt: "PicToSVG home page in dark mode, with the headline Convert Images to SVG Instantly and a drag and drop upload area"
images:
  - src: "/projects/pictosvg/pictosvg-demo.gif"
    alt: "Screen recording of a logo being converted, with the original image and the finished SVG shown side by side and a Download SVG button"
  - src: "/projects/pictosvg/mobile-feature.png"
    alt: "PicToSVG on a phone in light mode, with the upload area and a Remove background switch"

callouts:
  - label: "Problem"
    text: "A quick, uncluttered way to turn raster logos and icons into SVGs, for designers, small businesses and developers."
  - label: "Built"
    text: "A Next.js front end and a Python FastAPI service that traces images with VTracer."
  - label: "Pipeline"
    text: "Upload, optional background removal, vector tracing, then a side by side preview and download."
  - label: "Result"
    text: "More than 10,000 images converted in its first year."

measureLead: "Free to use with no sign-up."
metrics:
  - label: "Images converted in the first year"
    value: "10,000+"
  - label: "Image formats accepted"
    value: "3"
  - label: "Files per batch"
    value: "10"
  - label: "Tracing parameters in the API"
    value: "11"
---

## Overview

PicToSVG is a free web app that converts PNG, JPG and WebP images into SVGs. I designed it, built it and ran it myself. It launched on September 24, 2025, and I have since archived it. The front end is Next.js with TypeScript, and the tracing happens in a separate Python service. The app is aimed at logos, icons and flat illustrations, where a vector version is the useful one.

## The problem

Logos and icons often arrive as raster files, and turning them into something scalable usually means opening a design tool or using a converter site. I set out to build a converter that does one job quickly: drop in a file, see the result, download it. The audience I had in mind was freelance designers, small businesses, developers and anyone who needs a vector logo once in a while. I kept it to logos, icons and illustrations and left photographs alone, because that is where tracing gives clean results.

## What I built

A visitor drags in up to ten images, each up to 10 MB, and they join a queue with a progress bar for each file. When a conversion finishes, a preview shows the original and the SVG side by side, and the SVG downloads with one click. A switch turns on background removal for images that sit on a solid or busy backdrop. Dark and light themes are built in, and the layout works on phones and desktops.

Behind the page, the Next.js app sends each file to a FastAPI service written in Python. The service cleans up the image, removes the background if asked, traces it into vector paths with VTracer, and returns the SVG. Because it was free, a donation link sits in the header and a contact form sends messages to me by email.

## Technical notes

- The front end and the tracing service are separate. The Next.js client talks to the FastAPI service over HTTP through a small API client that reports progress, enforces a timeout, and sorts failures into network, server, validation and timeout errors, so the queue can show a useful message and offer a retry.
- Tracing uses VTracer's Python bindings. The API exposes eleven parameters, including color mode, stacked or cutout layering, spline or polygon curves, speckle filtering, color precision and path precision, with defaults chosen for logos and icons.
- Background removal has several strategies. One samples the image corners to find a solid background color and removes pixels within a color distance tolerance. Another runs the rembg neural network, and a third uses OpenCV's GrabCut. An automatic mode starts with the simplest, and each strategy falls back to a simpler one or to the original image if it fails.
- Every upload is checked for type and size in the browser and again in the Python service, and each image is normalized to an RGBA PNG before tracing.
- Originals and results can be stored temporarily in Cloudflare R2 through the S3 API with boto3, under keys organized by date and upload ID, with a seven day retention period. Storage switches itself off when its credentials are missing, so local development works without it.
- The contact form sends mail through Resend after validating the fields, with an in-memory limit of three requests per IP address every 15 minutes. The FastAPI service sets security headers on every response.
- The front end uses Radix UI primitives, Framer Motion for the queue and preview animations, next-themes for dark and light mode, and Vercel Analytics. The Python service ran on Railway behind Gunicorn with a Uvicorn worker, and the front end ran on Vercel.

## Outcome

PicToSVG converted more than 10,000 images in its first year. It ran as a free tool with no sign-up and no accounts, which kept the first use down to a single drag and drop. The project covers a full product from interface to infrastructure: a typed React front end, a Python processing service, temporary cloud storage, transactional email and a deployment on two platforms.

## What I'd do next

Expose more of the tracing controls in the interface. The API already accepts eleven parameters, but the page offers only the background switch, and a detail slider and a color count would help people tune a tricky logo. I would add per-IP rate limiting to the conversion endpoint, which today is only in place for the contact form. A documented API for developers is the third item, since it was on my roadmap and the service is already shaped for it.
