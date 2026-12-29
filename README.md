# Lone Larch Heating & Plumbing: local business website

A fast, accessible marketing site for a (fictional) Kalispell, Montana heating, cooling and plumbing company: clear call and quote paths, one page per service, a service-area map, and a Netlify-ready quote form.

**Live demo:** https://lone-larch-heating.netlify.app

![Cover](docs/cover.png)

> Lone Larch Heating & Plumbing is a made-up business created for a portfolio. The name was checked against web searches for the Flathead Valley and Montana, and no real business uses it. Phone numbers use the reserved 555-01xx range, the email uses the reserved `.example` domain, and the reviewers and team members are fictional. Every page footer says "Fictional business — portfolio demo by Clayton Clostio".

## Features

- **Multi-page static site** with a shared layout: Home, Services overview, six service pages, Service Area, About, FAQ, Contact / Request a Quote, a `/thanks/` success page and a custom 404.
- **Calls first:** a site-wide emergency banner, a sticky header with a click-to-call button on phones, and call and quote CTAs on every page.
- **Service pages** list "signs you need it", what's included, and a Montana winter note for each service (frozen pipes, below-zero no-heat priority, heat pumps mounted above the snow line), plus related services.
- **Service area:** a stylized SVG map of the northern Flathead Valley. Town positions are projected from real latitude and longitude, and each town gets a short local note and a typical drive time.
- **Quote form (Netlify Forms):** name, phone, email, street address and town, service (select), urgency (emergency / this week / flexible) and a message. Honeypot spam field, custom `/thanks/` page.
  - It works with **JavaScript disabled**: native HTML validation (`required`, `type`, `pattern`) blocks bad submissions and the form posts normally.
  - With JavaScript, a small inline script (under 3 KB) adds inline error messages, `aria-invalid` and `aria-describedby` wiring, and a focusable error summary. It also pre-selects the service when you arrive from a service page (`/contact/?service=heat-pumps`).
- **Original visual system:** a hand-built SVG hero scene (ridgelines, a golden western larch, a warm cabin and the service van), a larch logo mark, ridgeline section dividers, custom duotone service icons, a toolbox illustration and the area map. No stock photos.
- **SEO:** unique titles and meta descriptions, canonical URLs, Open Graph and Twitter cards with a 1200×630 image, `sitemap-index.xml` from `@astrojs/sitemap`, a generated `robots.txt`, and JSON-LD: `HVACBusiness` + `Plumber` with address, geo, hours, a 24/7 emergency contact point and an offer catalog on every page, `Service` on service pages, `FAQPage` on the FAQ page, and `BreadcrumbList` on inner pages.
- **Accessibility:** semantic landmarks, skip link, one `h1` per page, labelled controls, visible focus styles, AA contrast, `prefers-reduced-motion` respected, and the mobile menu is a native `<details>` element that works without JavaScript (a few inline lines add Escape to close, and close it when focus leaves).

## Lighthouse scores

Measured 2026-12-11 with Lighthouse 13.8.0 in its default **mobile** mode (simulated throttling), headless Chrome, against the production build served by `astro preview` on `localhost:4321`.

| Page | Performance | Accessibility | Best Practices | SEO |
|------|:-----------:|:-------------:|:--------------:|:---:|
| Home `/` | 100 | 100 | 100 | 100 |
| Contact `/contact/` | 100 | 100 | 100 | 100 |
| Service page `/services/heat-pumps/` | 100 | 100 | 100 | 100 |

All three pages: FCP 0.8 s, LCP 0.8 s, TBT 0 ms, CLS 0.

How the speed is achieved:

- Static HTML only. No framework runtime, and the only scripts are a few inline lines for the mobile menu and the small inline form enhancement on `/contact/`.
- All CSS is inlined into each page (`build.inlineStylesheets: 'always'`), so there are no render-blocking requests.
- Two self-hosted variable fonts (Fraunces for headings, Public Sans for text), Latin subset, woff2, about 63 KB total. Both use `font-display: swap` and are preloaded. Metric-matched fallback faces (`size-adjust`, `ascent-override`) keep text from shifting when the fonts swap in.
- All artwork is inline SVG with fixed aspect ratios, so there are no image requests and no layout shift.

## Stack

- [Astro 7](https://astro.build) with static output and plain CSS (scoped component styles plus one global stylesheet)
- `@astrojs/sitemap`, and `@lucide/astro` for UI icons, rendered to inline SVG at build time
- Netlify for hosting and Netlify Forms
- `playwright-core` driving the installed Chrome for the smoke test, screenshots and generated images

## Project structure

```
src/
  data/site.ts         business details (name, phone, address, hours), towns, nav
  data/services.ts     the six services: copy, signs, inclusions, winter notes
  data/content.ts      reviews and FAQ
  layouts/Base.astro   <head> (SEO, OG, JSON-LD, font preloads), banner, header, footer
  components/          Header, Footer, EmergencyBanner, Logo/LarchMark, HeroScene, AreaMap,
                       Ridge, ServiceIcon, Toolbox, PageHero, CtaBand, ReviewCard
  pages/               index, services/index, services/[slug], service-area, about, faq,
                       contact, thanks, 404, robots.txt.ts
  styles/global.css    design tokens, fonts, base and shared components
public/                fonts (+ OFL licenses), favicon.svg, favicon-32.png, apple-touch-icon.png,
                       icon-512.png, og.png
scripts/smoke.mjs      end-to-end checks (see below)
scripts/screenshots.mjs  docs/cover.png and docs/screenshot-*.png
scripts/make-images.mjs  og.png and PNG icons, rendered from the site's own SVGs
```

There is no database or backend. Business details live in `src/data/*.ts`, so changing the phone number, hours or towns there updates every page, the JSON-LD and the form options. A few things are kept by hand: the town positions and title in `AreaMap.astro`, the footer's Sunday line, and the phone number in `scripts/make-images.mjs` (which draws `public/og.png`) and `scripts/smoke.mjs`.

## Local setup

Requires Node 24 and npm.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # astro check (types) + static build into dist/
npm run preview      # serve dist/ on http://localhost:4321
```

With `npm run preview` running in another terminal:

```bash
npm run smoke        # 287 checks; exits 1 on any failure
npm run screenshots  # regenerate docs/cover.png and docs/screenshot-*.png
npm run images       # regenerate public/og.png and the PNG icons
```

The scripts use Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Override with `CHROME_PATH`, and override the server with `BASE_URL`.

The smoke test checks:

- every page returns 200 with no console errors, a unique title and description, a canonical URL, OG tags, JSON-LD, exactly one `h1`, the footer note, no external scripts and no stylesheet links
- every internal link resolves
- the 404 page, `robots.txt` and the sitemap
- the Netlify form attributes in the static HTML
- the form with JavaScript on: error summary, `aria-invalid`, and the POST body (captured by intercepting the request)
- the form with JavaScript off: native validation, then a successful POST that lands on `/thanks/`
- the mobile menu (including Escape and tabbing out of it) and click-to-call button
- no horizontal overflow at 360 px, and a header that fits at 320 px

To run Lighthouse yourself:

```bash
CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe" \
  npx lighthouse http://localhost:4321/ --chrome-flags="--headless=new" \
  --output=json --output-path=./.lighthouse/home.json
```

`.lighthouse/` is git-ignored.

## Deploying to Netlify

`netlify.toml` already sets the build command (`npm run build`), the publish directory (`dist`), Node 24, long-cache headers for `/_astro/*` and `/fonts/*`, and basic security headers. Netlify serves `404.html` for unknown URLs automatically, so no redirect rules are needed. This is a multi-page site, so do **not** add an SPA `/* /index.html 200` fallback.

**Site URL (canonical links, sitemap, robots.txt, OG image URLs):** `astro.config.mjs` reads `SITE_URL`, then Netlify's built-in `URL` variable, then falls back to the placeholder `https://lonelarch.example.com`. On Netlify the primary site URL is used automatically. To pin a custom domain, set an environment variable `SITE_URL=https://www.your-domain.com`. Editing the fallback line in `astro.config.mjs` only affects builds outside Netlify, because Netlify always sets `URL`.

## Turn on real email / payments / alerts

This site has no payments or alerts. The only live integration is the quote form, which needs no keys.

1. **Form detection.** Netlify detects forms automatically when it builds the site: the form `name="quote"` with `data-netlify="true"` in `dist/contact/index.html`. On newer accounts, form detection may need to be switched on first: **Project configuration → Forms → Form detection → Enable form detection** (older UI: *Site configuration → Forms*). Then trigger a new deploy so the form is registered. After that, the form appears under **Forms** in the Netlify dashboard, and submissions are listed there.
2. **Email on every submission.** Go to **Project configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**, choose the `quote` form, and enter the inbox address.
3. **Spam.** Submissions with the hidden `bot-field` filled in are discarded by Netlify. Netlify also runs its own spam filter, and flagged submissions appear under *Spam submissions* on the form page.
4. **Test it.** On the deployed site, submit the form once. You should land on `/thanks/` and see the submission in the Forms tab.

Netlify Forms cannot be tested on `localhost`, because a local server does not accept the POST. The smoke test instead checks the form markup Netlify looks for, and intercepts the POST to verify the submitted fields.

## Notes

- Fonts: Fraunces and Public Sans (SIL Open Font License 1.1, from Fontsource). The license files are in `public/fonts/`.
- `npm audit` reports moderate advisories in `svgo` / `css-what`, which come in through Astro's build tooling. They are build-time only, and nothing from them ships to the browser.
