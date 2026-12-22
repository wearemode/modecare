import { defineConfig } from 'astro/config';

// Don't let the live site go out with forms that can't send
if (process.env.CF_PAGES_BRANCH === 'main' && !process.env.PUBLIC_HUBSPOT_FORM_ID) {
  throw new Error('Set PUBLIC_HUBSPOT_FORM_ID in Cloudflare Pages before deploying (see README.md).');
}

// Keep all CSS and JS in files so the Content-Security-Policy in
// public/_headers can disallow inline styles and scripts.
export default defineConfig({
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
