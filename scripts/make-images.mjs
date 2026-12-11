// Renders the raster brand assets (Open Graph card, touch icon, PNG favicons) from the
// site's own SVG artwork, using the locally installed Chrome. Run against a preview server:
//   npm run build && npm run preview   (in another terminal)
//   node scripts/make-images.mjs
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';

const BASE = process.env.BASE_URL || 'http://localhost:4321';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const pub = (f) => fileURLToPath(new URL(`../public/${f}`, import.meta.url));

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

// 1. Open Graph card (1200x630): reuse the hero scene and logo from the real home page.
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.evaluate(() => {
  const scene = document.querySelector('.hero-frame svg').outerHTML;
  const mark = document.querySelector('.site-header .logo-mark').outerHTML;
  document.head.insertAdjacentHTML(
    'beforeend',
    `<style>
      body{margin:0;width:1200px;height:630px;overflow:hidden;background:#142a20}
      .og{display:grid;grid-template-columns:600px 600px;height:630px;
        background:radial-gradient(80% 90% at 10% 0%,rgb(227 167 58/.18),transparent 60%),linear-gradient(180deg,#142a20,#1a3328)}
      .og-copy{padding:64px 40px 56px 64px;display:flex;flex-direction:column;color:#f5f1e9}
      .og-brand{display:flex;align-items:center;gap:16px}
      .og-brand svg{width:64px;height:64px}
      .og-name{font-family:var(--font-display);font-weight:700;font-size:34px;letter-spacing:-.02em;color:#fbf9f5;line-height:1}
      .og-sub{font-family:var(--font-body);font-weight:700;font-size:13px;letter-spacing:.18em;color:#f0c25e;margin-top:6px}
      .og h1{font-family:var(--font-display);font-size:60px;line-height:1.04;letter-spacing:-.025em;margin:auto 0 0;color:#fbf9f5}
      .og p{font-family:var(--font-body);font-size:22px;color:#c8d3cd;margin:20px 0 0;line-height:1.4}
      .og-phone{display:inline-block;margin-top:28px;padding:14px 26px;border-radius:999px;background:#e3a73a;color:#1b2228;
        font-family:var(--font-body);font-weight:700;font-size:24px;align-self:flex-start}
      .og-art{position:relative;padding:40px 40px 40px 0}
      .og-art svg{width:100%;height:100%;border-radius:24px;object-fit:cover}
    </style>`,
  );
  document.body.innerHTML = `
    <div class="og">
      <div class="og-copy">
        <div class="og-brand">${mark}<div><div class="og-name">Lone Larch</div><div class="og-sub">HEATING &amp; PLUMBING</div></div></div>
        <h1>Heat that holds through a Flathead winter.</h1>
        <p>Furnaces, boilers, heat pumps, water heaters and drains. Kalispell, Whitefish and the Flathead Valley.</p>
        <span class="og-phone">24/7 · (406) 555-0142</span>
      </div>
      <div class="og-art">${scene}</div>
    </div>`;
  const art = document.querySelector('.og-art svg');
  art.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  art.style.aspectRatio = 'auto';
});
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: pub('og.png') });

// 2. Icons from the SVG favicon.
const icon = async (size, file, background) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;background:${background || 'transparent'}">
       <img src="${BASE}/favicon.svg" width="${size}" height="${size}" style="display:block${background ? ';clip-path:none' : ''}">
     </body></html>`,
  );
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: pub(file), omitBackground: !background });
};
await icon(32, 'favicon-32.png');
await icon(512, 'icon-512.png');
// Apple touch icons should be opaque; iOS applies its own corner mask.
await icon(180, 'apple-touch-icon.png', '#1a3328');

await browser.close();
console.log('Wrote public/og.png, favicon-32.png, icon-512.png, apple-touch-icon.png');
