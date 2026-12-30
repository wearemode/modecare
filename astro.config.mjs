import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Keep all CSS and JS in files so the Content-Security-Policy in
// public/_headers can disallow inline styles and scripts.
export default defineConfig({
  site: 'https://www.modecare.co.uk',
  integrations: [sitemap()],
  // Page addresses have no slash at the end, such as /hacked-craft-cms
  trailingSlash: 'never',
  build: { inlineStylesheets: 'never', format: 'file' },
  vite: { build: { assetsInlineLimit: 0 } },
});
