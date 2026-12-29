// End-to-end smoke test against the built site served locally.
//   npm run build && npm run preview     (in another terminal)
//   npm run smoke
// Drives the installed Chrome via playwright-core (no browser download). Exits 1 on any failure.
import { chromium } from 'playwright-core';

const BASE = (process.env.BASE_URL || 'http://localhost:4321').replace(/\/$/, '');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const services = ['furnace-boiler-repair', 'heat-pumps', 'water-heaters', 'drain-cleaning', 'winterization', 'emergency-service'];
const pages = ['/', '/services/', ...services.map((s) => `/services/${s}/`), '/service-area/', '/about/', '/faq/', '/contact/', '/thanks/'];

const failures = [];
let checks = 0;
const check = (ok, msg) => {
  checks++;
  if (!ok) {
    failures.push(msg);
    console.error(`  ✗ ${msg}`);
  }
};

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

// ---------- Every page: status, console, SEO basics, layout ----------
console.log('Pages');
const titles = new Set();
const descriptions = new Set();
const internalLinks = new Set();
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const path of pages) {
    const errors = [];
    const onConsole = (m) => m.type() === 'error' && errors.push(m.text());
    const onError = (e) => errors.push(e.message);
    page.on('console', onConsole);
    page.on('pageerror', onError);
    const res = await page.goto(BASE + path, { waitUntil: 'networkidle' });
    check(res?.status() === 200, `${path}: HTTP ${res?.status()}`);

    const info = await page.evaluate(() => {
      const meta = (sel) => document.querySelector(sel)?.getAttribute('content') ?? '';
      let ld = null;
      try {
        ld = JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || 'null');
      } catch {}
      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
        ogImage: meta('meta[property="og:image"]'),
        ogTitle: meta('meta[property="og:title"]'),
        robots: meta('meta[name="robots"]'),
        h1: document.querySelectorAll('h1').length,
        lang: document.documentElement.lang,
        ld,
        tel: [...document.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute('href')),
        links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')),
        demoNote: document.body.textContent.includes('Fictional business — portfolio demo by Clayton Clostio'),
        preloads: [...document.querySelectorAll('link[rel="preload"][as="font"]')].length,
        stylesheets: document.querySelectorAll('link[rel="stylesheet"]').length,
        scripts: [...document.querySelectorAll('script[src]')].map((s) => s.src),
      };
    });
    check(info.title.length > 10 && !titles.has(info.title), `${path}: missing or duplicate <title> "${info.title}"`);
    titles.add(info.title);
    check(info.description.length >= 70 && info.description.length <= 170 && !descriptions.has(info.description), `${path}: meta description missing, duplicate or wrong length (${info.description.length})`);
    descriptions.add(info.description);
    check(/^https?:\/\//.test(info.canonical) && info.canonical.endsWith(path), `${path}: canonical "${info.canonical}"`);
    check(/^https?:\/\/.+\/og\.png$/.test(info.ogImage) && info.ogTitle, `${path}: Open Graph tags`);
    check(info.h1 === 1, `${path}: expected exactly one <h1>, found ${info.h1}`);
    check(info.lang === 'en-US', `${path}: <html lang>`);
    const types = (info.ld?.['@graph'] || []).flatMap((n) => [].concat(n['@type']));
    check(types.includes('HVACBusiness') && types.includes('Plumber'), `${path}: LocalBusiness JSON-LD missing`);
    if (path === '/faq/') check(types.includes('FAQPage'), '/faq/: FAQPage JSON-LD missing');
    if (path.startsWith('/services/') && path !== '/services/') check(types.includes('Service'), `${path}: Service JSON-LD missing`);
    check(info.tel.length > 0 && info.tel.every((t) => t === 'tel:+14065550142'), `${path}: click-to-call links`);
    check(info.demoNote, `${path}: fictional-business footer note missing`);
    check(info.preloads === 2, `${path}: font preloads`);
    check(info.stylesheets === 0, `${path}: render-blocking stylesheet link found (CSS should be inlined)`);
    check(info.scripts.length === 0, `${path}: external scripts found: ${info.scripts.join(', ')}`);
    if (path === '/thanks/') check(info.robots.includes('noindex'), '/thanks/: should be noindex');
    else check(!info.robots.includes('noindex'), `${path}: unexpectedly noindex`);
    const navCurrent = await page.locator('.nav-desktop [aria-current]').evaluateAll((els) => els.map((a) => [a.getAttribute('href'), a.getAttribute('aria-current')]));
    check(navCurrent.every(([href, v]) => v === (href === path ? 'page' : 'true')), `${path}: nav aria-current ${JSON.stringify(navCurrent)}`);
    info.links.forEach((l) => internalLinks.add(l.split('#')[0].split('?')[0]));

    check(errors.length === 0, `${path}: console errors: ${errors.join(' | ')}`);
    page.off('console', onConsole);
    page.off('pageerror', onError);
  }
  await ctx.close();
}

// ---------- Internal links resolve ----------
console.log('Internal links');
for (const link of internalLinks) {
  const res = await fetch(BASE + link);
  check(res.status === 200, `link ${link} -> HTTP ${res.status}`);
}

// ---------- 404, robots, sitemap ----------
console.log('404 / robots / sitemap');
{
  const res = await fetch(`${BASE}/definitely-not-a-page/`);
  const html = await res.text();
  check(res.status === 404, `unknown URL should 404, got ${res.status}`);
  check(html.includes('This trail is snowed over'), 'custom 404 page not served');
  const robots = await (await fetch(`${BASE}/robots.txt`)).text();
  check(/Sitemap: https?:\/\/\S+\/sitemap-index\.xml/.test(robots), 'robots.txt Sitemap line');
  const idx = await fetch(`${BASE}/sitemap-index.xml`);
  check(idx.status === 200, 'sitemap-index.xml');
  const sm = await (await fetch(`${BASE}/sitemap-0.xml`)).text();
  for (const p of pages.filter((p) => p !== '/thanks/')) check(sm.includes(`${p}</loc>`), `sitemap missing ${p}`);
  check(!sm.includes('/thanks/'), 'sitemap should not list /thanks/');
}

// ---------- Netlify form markup (as Netlify's build bot sees it) ----------
console.log('Contact form markup');
{
  const html = await (await fetch(`${BASE}/contact/`)).text();
  const form = html.match(/<form[^>]*name="quote"[^>]*>/)?.[0] ?? '';
  check(form.length > 0, 'form[name="quote"] present in static HTML');
  check(/method="POST"/i.test(form), 'form method="POST"');
  check(/action="\/thanks\/"/.test(form), 'form action="/thanks/"');
  check(/data-netlify="true"/.test(form), 'form data-netlify="true"');
  check(/netlify-honeypot="bot-field"/.test(form), 'form netlify-honeypot="bot-field"');
  check(/<input type="hidden" name="form-name" value="quote"/.test(html), 'hidden form-name input');
  check(/name="bot-field"/.test(html), 'honeypot input');
}

// ---------- Contact form behaviour with JavaScript ----------
console.log('Contact form (JS on)');
const fillValid = async (page) => {
  await page.fill('#f-name', 'Test Person');
  await page.fill('#f-phone', '(406) 555-0199');
  await page.fill('#f-email', 'test@example.com');
  await page.fill('#f-address', '12 Example Rd');
  await page.selectOption('#f-town', 'Whitefish');
  await page.selectOption('#f-service', 'Water Heaters');
  await page.check('#u-this-week');
  await page.fill('#f-message', 'Pilot light keeps going out.');
};
const interceptPost = async (page, posts) => {
  const thanksHtml = await (await fetch(`${BASE}/thanks/`)).text();
  await page.route('**/thanks/', async (route) => {
    const req = route.request();
    if (req.method() === 'POST') {
      posts.push(req.postData() || '');
      return route.fulfill({ status: 200, contentType: 'text/html', body: thanksHtml });
    }
    return route.continue();
  });
};
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const posts = [];
  await interceptPost(page, posts);
  await page.goto(`${BASE}/contact/?service=heat-pumps`, { waitUntil: 'networkidle' });
  check((await page.inputValue('#f-service')) === 'Cold-Climate Heat Pumps', 'service pre-selected from ?service= query');

  const unlabeled = await page.evaluate(() =>
    [...document.querySelectorAll('#quote-form input:not([type=hidden]), #quote-form select, #quote-form textarea')]
      .filter((el) => el.name !== 'bot-field' && el.labels.length === 0)
      .map((el) => el.name),
  );
  check(unlabeled.length === 0, `controls without labels: ${unlabeled.join(', ')}`);

  await page.selectOption('#f-service', '');
  await page.fill('#f-name', '   '); // spaces only must count as empty
  await page.click('button[type=submit]');
  const state = await page.evaluate(() => ({
    summaryVisible: !document.getElementById('error-summary').hidden,
    focused: document.activeElement?.id,
    items: document.querySelectorAll('#error-summary li').length,
    invalid: [...document.querySelectorAll('[aria-invalid="true"]')].map((e) => e.name),
    describedOk: (() => {
      const el = document.getElementById('f-phone');
      return (el.getAttribute('aria-describedby') || '').includes('f-phone-error');
    })(),
  }));
  check(state.summaryVisible && state.focused === 'error-summary', 'error summary shown and focused on empty submit');
  check(state.items === 5, `error summary should list 5 problems, got ${state.items}`);
  check(['name', 'phone', 'town', 'service', 'urgency'].every((n) => state.invalid.includes(n)), `aria-invalid on required fields: ${state.invalid}`);
  check(state.describedOk, 'error text linked with aria-describedby');
  check(posts.length === 0, 'invalid form must not submit');

  const acceptedPhones = [];
  for (const phone of ['12345', '(406) 555-01999', '1 406 555 019']) {
    await page.fill('#f-phone', phone);
    await page.click('button[type=submit]');
    if (!(await page.locator('#f-phone-error').isVisible())) acceptedPhones.push(phone);
  }
  check(acceptedPhones.length === 0, `phone pattern error visible for numbers with missing or extra digits: ${acceptedPhones.join(', ')}`);

  await fillValid(page);
  await Promise.all([page.waitForURL('**/thanks/'), page.click('button[type=submit]')]);
  const body = new URLSearchParams(posts[0] || '');
  check(body.get('form-name') === 'quote', 'POST includes form-name=quote');
  check(body.get('name') === 'Test Person' && body.get('urgency') === 'this-week' && body.get('town') === 'Whitefish', 'POST includes field values');
  check(body.get('bot-field') === '', 'honeypot submitted empty');
  check((await page.textContent('h1'))?.includes('We have your request'), '/thanks/ page shown after submit');

  // Mobile header: click-to-call and the no-JS <details> menu.
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  check(await page.locator('.header-call').isVisible(), 'mobile header Call button visible');
  await page.click('.menu summary');
  check(await page.locator('.menu-panel a[href="/service-area/"]').isVisible(), 'mobile menu opens');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(overflow <= 0, `horizontal overflow at 390px: ${overflow}px`);

  // Keyboard: Escape closes the menu, and so does tabbing out of it (the panel covers the breadcrumb).
  const menuOpen = () => page.evaluate(() => document.querySelector('.menu').open);
  await page.goto(`${BASE}/faq/`, { waitUntil: 'networkidle' });
  await page.focus('.menu summary');
  await page.keyboard.press('Enter');
  check(await menuOpen(), 'Enter opens the mobile menu');
  await page.focus('.menu-panel a[href="/about/"]');
  await page.keyboard.press('Escape');
  check(!(await menuOpen()), 'Escape closes the mobile menu');
  check(await page.evaluate(() => document.activeElement?.matches('.menu summary')), 'Escape returns focus to the menu button');
  await page.keyboard.press('Enter');
  await page.focus('.menu-ctas a:last-child');
  check(await menuOpen(), 'mobile menu stays open while focus is inside');
  await page.keyboard.press('Tab');
  check(!(await menuOpen()), 'tabbing out closes the mobile menu');

  // 320px is also what a 1280px window at 400% zoom gets (WCAG 1.4.10).
  await page.setViewportSize({ width: 320, height: 640 });
  const headerRight = await page.evaluate(() => document.querySelector('.header-actions').getBoundingClientRect().right);
  check(headerRight <= 320, `header runs past the right edge at 320px (${headerRight}px)`);
  await ctx.close();
}

// ---------- Contact form with JavaScript disabled ----------
console.log('Contact form (JS off)');
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  const posts = [];
  await interceptPost(page, posts);
  await page.goto(`${BASE}/contact/`, { waitUntil: 'networkidle' });
  await page.click('button[type=submit]');
  await page.waitForTimeout(300);
  check(posts.length === 0 && page.url().endsWith('/contact/'), 'native validation blocks an empty submit without JS');
  await fillValid(page);
  await Promise.all([page.waitForURL('**/thanks/'), page.click('button[type=submit]')]);
  check(new URLSearchParams(posts[0] || '').get('phone') === '(406) 555-0199', 'form submits without JS');
  await ctx.close();
}

// ---------- Narrowest supported width ----------
console.log('360px layout');
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } });
  const page = await ctx.newPage();
  for (const path of pages) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(overflow <= 0, `${path}: horizontal overflow at 360px (${overflow}px)`);
  }
  await ctx.close();
}

await browser.close();

if (failures.length) {
  console.error(`\nSMOKE TEST FAILED: ${failures.length} of ${checks} checks failed.`);
  process.exit(1);
}
console.log(`\nSmoke test passed: ${checks} checks.`);
