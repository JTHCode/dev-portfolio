---
title: "Oneida County Auto Repair & Towing"
slug: "ocart"
plate: 4
order: 3
draft: false
featured: false

summary: "A single-page website for a Rhinelander, Wisconsin auto repair shop and towing company, with a live towing cost estimator and content the owner edits from a Google Sheet."
role: "Solo developer"
year: "2025-2026"
status: "Live"
type: "Client work"

stack:
  - React
  - TypeScript
  - Vite
  - Tailwind CSS
  - Google Maps Platform
  - Google Sheets API
  - Vercel Functions
  - React Hook Form

ai: false
aiNote: ""
aiImage:
  src: ""
  alt: ""

links:
  live: "https://www.oneidaautoandtowing.com/"
  repo: "https://github.com/JTHCode/OCART"
  caseStudy: ""

cover: "/projects/ocart/desktop-home-page.png"
coverAlt: "Screenshot of the Oneida County Auto Repair & Towing home page"
images:
  - src: "/projects/ocart/google-sheets-cms.gif"
    alt: "Screen recording of the Google Sheet the owner edits, with one tab each for services, hours, towing rates, about and announcements"
  - src: "/projects/ocart/towing-estimator.png"
    alt: "Towing estimator with a pickup address, the distance slider and the estimate card showing a quote"
  - src: "/projects/ocart/mobile-home-page.png"
    alt: "Mobile view of the home page"
  - src: "/projects/ocart/contact-and-directions.png"
    alt: "Contact form and Google Map with the shop's address in Rhinelander, Wisconsin"

callouts:
  - label: "Problem"
    text: "The owner wanted a clean site he could edit himself, without a complicated CMS or website builder."
  - label: "Built"
    text: "A responsive React site that uses a Google Sheet he already knows as its CMS, plus a Google Maps towing estimator."
  - label: "Estimator"
    text: "Autocomplete addresses, driving distances from Google Maps, and the shop's own per-mile rates."
  - label: "Owner control"
    text: "Services, hours, towing rates, announcements and About text all come from a Google Sheet."

measureLead: "What the build covers."
metrics:
  - label: "Content areas editable from the Google Sheet"
    value: "5"
  - label: "Towing estimate methods"
    value: "2"
  - label: "Towing rates the owner can change"
    value: "3"
---

## Overview

Oneida County Auto Repair & Towing is a shop in Rhinelander, Wisconsin that runs both a repair garage and a 24/7 towing service. I designed and built its website as a single responsive page: hero, announcement banner, services, towing estimator, hours, about, contact form and a map with directions. The site is a React and TypeScript app styled with Tailwind CSS and deployed on Vercel.

## The problem

The owner wanted a clean, good-looking website that he could edit himself, covering the things that change: prices, hours, towing rates, announcements and the About text. He didn't want to learn a complicated CMS or a website builder app to do it. Without that, every price change or holiday closure would mean calling a developer. The site also had to answer the question a customer in a breakdown has, which is roughly what a tow will cost.

My answer was to use Google Sheets as the CMS. The owner already knows it, so there was nothing new to learn: he edits a cell, and the website shows it.

## What I built

The page follows a black, white and red brand style, with League Spartan for headings and Inter for body text. The services section shows five featured services as cards, with the rest of the price list in a modal. The hours section keeps separate hours and phone lines for the repair shop and for towing.

The towing estimator is the centerpiece. A customer enters a pickup address using Google Places autocomplete, then either picks a drop-off address or uses a slider for the tow distance. The site asks the Google Maps Distance Matrix for the driving distance from the shop to the pickup, and from the pickup to the drop-off when an address is given. It prices the trip as a flat fee plus a per-mile rate for each leg and shows the total in an estimate card, with a reminder to call to confirm.

All of the text the owner needs to change lives in a Google Sheet with five tabs: services, hours, towing rates, about and announcements. A small serverless function reads the sheet and the React app renders what it gets back. Announcements marked Y in the sheet scroll across a banner under the hero, and the banner disappears when none are marked.

## Technical notes

- The serverless function in api/sheets.js authenticates to Google with a service account. It signs an RS256 JWT with Node's built-in crypto module, exchanges it for an access token, and keeps that token in memory until a minute before it expires. It uses the read-only Sheets scope and adds no Google client library.
- Each tab has a fixed range and header list. Columns that hold the owner's instructions fall outside the range, blank rows are dropped, and an unknown tab name returns an error that lists the valid ones. Responses are cached at the edge for five minutes with stale-while-revalidate, so sheet edits show up within minutes and the Sheets API is not called on every page view.
- The site first read the sheet through the sheets.best service. I replaced that with direct Google Sheets API calls so there is no third-party service in the path and the credentials stay on the server.
- The towing rates parser accepts values like "$4" and several spellings of each rate name, and falls back to default rates if the sheet is missing a row or fails to load. The estimate is rounded to cents.
- The Google Maps script loads once through a shared hook. Distance lookups run behind a one-second debounce while the customer types, and the autocomplete is limited to US addresses.
- Each data-driven section has its own loading skeleton and error message. The services modal closes on Escape and locks page scroll while open.
- Vercel builds the frontend from a subfolder using a root vercel.json, and the API function deploys alongside it. The README documents the environment variables, the sheet schema and local development with two processes.

## Outcome

The site launched in December 2025. The owner of Oneida County Auto Repair & Towing can change service prices, hours, towing rates, announcements and the About text in a Google Sheet, and the website reflects those changes within a few minutes without a developer. Customers can get a towing estimate from addresses or a distance slider on the same page where they find the shop's hours and phone numbers.

## What I'd do next

I want to add appointment booking that connects to the shop's real shop management software. A customer would pick a service and a time on the site, and the appointment would land in the system the shop already runs on, so nobody has to retype it. The same connection could feed the services list and the open time slots, so the website and the shop's schedule agree. The first step is finding out what integration the shop's software offers, since that decides how much of this can be built.
