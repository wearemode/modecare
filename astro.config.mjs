import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keep all CSS in files so the Content-Security-Policy in public/_headers
  // can disallow inline styles.
  build: { inlineStylesheets: 'never' },
});
