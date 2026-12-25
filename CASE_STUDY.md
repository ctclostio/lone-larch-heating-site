# Lone Larch Heating & Plumbing: website for a local trades company

**Summary:** A fast, accessible multi-page website for a Kalispell, Montana heating and plumbing company, built so a homeowner with no heat at 2 a.m. can call in one tap or request a quote in under a minute.

## Description

Home-services companies get most of their work from people searching on a phone, often in a hurry. Many trade websites are slow page-builder templates, bury the phone number, and use quote forms that break on mobile or without JavaScript.

I designed and built a complete site for Lone Larch Heating & Plumbing, a fictional Flathead Valley company. There are twelve indexable pages: home, a services overview, six service pages, service area, about, FAQ and contact, plus thanks and 404 pages. Every page has an emergency banner and a sticky header with a click-to-call button. Each service page lists the signs you need it, what is included and a Montana-specific winter note. A hand-drawn SVG map shows the seven towns served.

The quote form uses Netlify Forms with a honeypot field and a custom thank-you page. It validates and submits with JavaScript turned off, and adds an accessible error summary when JavaScript is on. All illustration is original SVG, and the fonts are self-hosted. Local SEO comes from unique metadata, a sitemap and LocalBusiness structured data.

**Result:** Lighthouse mobile scored 100 in Performance, Accessibility, Best Practices and SEO on the home, contact and service pages, with 0.8-second largest contentful paint and zero layout shift. A 282-check browser test covers every page, link and form path.

## Key features

- Click-to-call header and emergency banner on every page
- Six service pages, each with signs, inclusions, a winter note and related services
- SVG service-area map with town positions projected from real coordinates
- Netlify Forms quote form that works without JavaScript and has an accessible error summary
- Original SVG illustration system: hero scene, larch logo, ridgeline dividers, icons
- HVACBusiness / Plumber, Service, FAQPage and BreadcrumbList JSON-LD, plus a sitemap, robots.txt, canonical URLs and Open Graph tags
- Lighthouse mobile 100 / 100 / 100 / 100, with automated smoke tests in Playwright

## Tech tags

Astro, HTML, CSS, SVG, JavaScript, Netlify, Netlify Forms, SEO, Schema.org, Accessibility (WCAG), Web Performance, Lighthouse, Playwright, Responsive Design

## My role

Sole designer and developer: information architecture, copywriting, visual design and SVG illustration, front-end build, SEO and structured data, accessibility and performance tuning, automated testing, and Netlify deployment configuration.
