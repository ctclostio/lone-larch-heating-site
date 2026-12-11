// Captures portfolio screenshots from the running site with the installed Chrome:
//   docs/screenshot-*.png  1440x900 desktop views
//   docs/screenshot-mobile.png  390x844
//   docs/cover.png  1600x1200 composition of the real desktop and mobile captures
// Usage: npm run build && npm run preview (another terminal), then npm run screenshots
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import { mkdir } from 'node:fs/promises';

const BASE = (process.env.BASE_URL || 'http://localhost:4321').replace(/\/$/, '');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const docs = (f) => fileURLToPath(new URL(`../docs/${f}`, import.meta.url));
await mkdir(docs(''), { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });

const shoot = async ({ path, file, width = 1440, height = 900, scale = 1, scrollTo, action }) => {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (scrollTo) {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - header - 24);
    }, scrollTo);
  }
  if (action) await action(page);
  await page.waitForTimeout(150);
  const buf = await page.screenshot(file ? { path: docs(file) } : {});
  await ctx.close();
  return buf;
};

await shoot({ path: '/', file: 'screenshot-home.png' });
await shoot({ path: '/services/winterization/', file: 'screenshot-service.png' });
await shoot({ path: '/service-area/', file: 'screenshot-service-area.png', scrollTo: '.area-layout' });
await shoot({ path: '/contact/', file: 'screenshot-contact.png', scrollTo: '.contact-grid' });
await shoot({ path: '/', file: 'screenshot-mobile.png', width: 390, height: 844 });

// Cover: hi-DPI captures placed in a browser frame and a phone frame.
const desktop = (await shoot({ path: '/', scale: 2 })).toString('base64');
const mobile = (
  await shoot({
    path: '/services/heat-pumps/',
    width: 390,
    height: 844,
    scale: 3,
  })
).toString('base64');

const ctx = await browser.newContext({ viewport: { width: 1600, height: 1200 } });
const page = await ctx.newPage();
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' }); // for the site's fonts
await page.evaluate(
  ([d, m]) => {
    document.head.insertAdjacentHTML(
      'beforeend',
      `<style>
        body{margin:0;width:1600px;height:1200px;overflow:hidden}
        .cover{position:relative;width:1600px;height:1200px;overflow:hidden;
          background:radial-gradient(70% 60% at 85% 0%,rgb(227 167 58/.28),transparent 60%),linear-gradient(160deg,#142a20,#1a3328 55%,#0f1f18)}
        .cap{position:absolute;left:96px;top:78px;color:#f5f1e9;font-family:var(--font-body)}
        .cap b{display:block;font-family:var(--font-display);font-size:46px;letter-spacing:-.02em;color:#fbf9f5}
        .cap span{display:block;margin-top:10px;font-size:20px;color:#f0c25e;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
        .browser{position:absolute;left:96px;top:236px;width:1240px;border-radius:16px;overflow:hidden;background:#fbf9f5;
          box-shadow:0 50px 100px -30px rgb(0 0 0/.65),0 0 0 1px rgb(255 255 255/.08)}
        .bar{height:44px;display:flex;align-items:center;gap:8px;padding:0 18px;background:#eae3d6}
        .bar i{width:12px;height:12px;border-radius:50%;background:#c9bfae}
        .bar em{margin-left:18px;flex:0 0 420px;height:26px;border-radius:8px;background:#fbf9f5;font:500 14px var(--font-body);
          color:#46545f;display:flex;align-items:center;padding-left:14px;font-style:normal}
        .browser img{display:block;width:1240px}
        .phone{position:absolute;right:96px;top:400px;width:320px;padding:12px;border-radius:52px;background:#0b1712;
          box-shadow:0 50px 90px -20px rgb(0 0 0/.7),0 0 0 2px rgb(255 255 255/.1)}
        .phone img{display:block;width:100%;border-radius:40px}
        .ridge{position:absolute;left:0;right:0;bottom:-2px;width:100%;height:150px}
      </style>`,
    );
    document.body.innerHTML = `
      <div class="cover">
        <div class="cap"><b>Lone Larch Heating &amp; Plumbing</b><span>Local business site · Astro · Lighthouse 100</span></div>
        <div class="browser"><div class="bar"><i></i><i></i><i></i><em>lonelarch.example.com</em></div><img src="data:image/png;base64,${d}"></div>
        <div class="phone"><img src="data:image/png;base64,${m}"></div>
        <svg class="ridge" viewBox="0 0 1600 150" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 150V96L90 74L160 88L250 50L330 78L420 56L520 92L620 60L700 34L790 66L880 52L980 88L1070 64L1160 80L1260 40L1340 66L1430 58L1520 86L1600 70V150Z" fill="#0f1f18" opacity=".9"/>
        </svg>
      </div>`;
  },
  [desktop, mobile],
);
await page.waitForFunction(() => [...document.images].every((i) => i.complete));
await page.screenshot({ path: docs('cover.png') });
await ctx.close();

await browser.close();
console.log('Wrote docs/cover.png and docs/screenshot-*.png');
