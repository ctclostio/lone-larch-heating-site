// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production URL used for canonical links, Open Graph URLs, the sitemap and robots.txt.
// Change the fallback below once the real domain is known. On Netlify, the built-in
// `URL` environment variable (the site's primary URL) is picked up automatically.
const SITE_URL = process.env.SITE_URL || process.env.URL || 'https://lonelarch.example.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline all CSS into each page: no render-blocking stylesheet requests.
    inlineStylesheets: 'always',
  },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|404)\/?$/.test(page),
    }),
  ],
});
