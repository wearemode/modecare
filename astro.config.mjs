import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Keep all CSS and JS in files so the Content-Security-Policy in
// public/_headers can disallow inline styles and scripts.
export default defineConfig({
  site: 'https://www.modecare.co.uk',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
