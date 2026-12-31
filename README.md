# MODE Care

Landing page for MODE Care, built with [Astro](https://astro.build) as a fully static site.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the build locally
```

## Deploy (Cloudflare Pages)

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Astro           |
| Build command    | `npm run build` |
| Output directory | `dist`          |

The Node version comes from `.nvmrc`. Response headers are set in `public/_headers`.

To deploy from your machine instead: `npm run build && npx wrangler pages deploy dist`.

## HubSpot form

All the forms send to one HubSpot form. Its ID and the field names are in `src/hubspot.ts`; if you change the fields in HubSpot, change them there too. The type of request (free call, audit or emergency clean-up) shows as the page name on each submission.

## Layout

- `src/pages/index.astro`: the page, one component per section
- `src/pages/hacked-craft-cms.astro`: the hacked site page. Its phone number, starting price and example are in `src/content.ts` (each hidden until filled in)
- `src/pages/guides/`: the guides and their index. To add one, make its page here and add it to `guides` in `src/content.ts`, which holds its title, description and dates
- `src/pages/404.astro`: the not-found page, which Cloudflare Pages serves for any unknown address
- `src/content.ts`: the eight checks, their example ratings, and client quotes (hidden until there is one)
- `src/components/`: sections, with their content and styles
- `src/styles/global.css`: colours, type and shared styles
- `PRODUCT.md`, `DESIGN.md`, `.impeccable/`: product facts and design record
- `public/share.png`: the image shown when the site is shared, a 1200 by 630 screenshot of `design/share-image.html`
- `design/`: the original mockup, for reference only (not built or deployed)
