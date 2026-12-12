# Roxbiab

Website for **Roxbiab**, a nail studio in Haarlem (the Netherlands) specialised in BIAB and gel polish.

**Preview:** https://roxbiab-test.netlify.app (moving to `www.roxbiab.nl`)

![Homepage of the Roxbiab website](docs/screenshot.jpg)

## What it is

A fast, static, mobile-first website for a one-person nail studio. Visitors are mostly existing and new clients on their phone who want to see what a treatment costs and book an appointment. The site is in Dutch.

- Treatments and prices, with a page per treatment group
- Online booking and reviews through the studio's booking system (Salonized)
- Gallery with a CSS-only filter, contact and route page with a click-to-load map
- FAQ, terms and privacy statement

## Tech

- [Astro](https://astro.build) 7, fully static output
- [Tailwind CSS](https://tailwindcss.com) 4
- Almost no JavaScript: a few small inline scripts for the reviews widget and the map
- Self-hosted fonts (Fraunces and Inter), no tracking cookies
- Responsive AVIF and WebP images through Astro's image pipeline
- SEO: JSON-LD (`NailSalon`, `BreadcrumbList`, `FAQPage`), sitemap, canonical URLs and Open Graph tags
- Hosted on Netlify

All studio data (address, opening hours, treatments and prices) lives in one file, [`src/data/salon.ts`](src/data/salon.ts), so the owner can update it without touching the pages.

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:4321. Use `127.0.0.1` rather than `localhost`: the booking widget does not load on `localhost`.

```bash
npm run build      # production build in dist/
npm run controle   # checks titles, headings, links and structured data of the build
```

## Documentation

The owner's manual is in Dutch: [HANDLEIDING.md](HANDLEIDING.md) covers editing texts, prices and photos and publishing the site. [FOTOS.md](FOTOS.md) lists every photo slot.
