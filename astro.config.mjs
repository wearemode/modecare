import { defineConfig } from 'astro/config';

// Keep all CSS and JS in files so the Content-Security-Policy in
// public/_headers can disallow inline styles and scripts.
export default defineConfig({
  site: 'https://www.modecare.co.uk',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
