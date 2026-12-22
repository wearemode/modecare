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

Both forms on the page send to one HubSpot form (`src/hubspot.ts`).

1. In HubSpot, create an embedded form with four contact fields: First name, Email, Website URL and Message. Make only Email required; the short form at the top doesn't ask for a name.
2. Copy the form's ID.
3. Set `PUBLIC_HUBSPOT_FORM_ID` in Cloudflare Pages, and in a local `.env` (see `.env.example`). Rebuild after changing it.

Cloudflare builds of `main` stop with an error until it's set. Local and preview builds still work, but their forms can't send. The type of request and Craft version arrive in the Message field.

## Layout

- `src/pages/index.astro`: the page, one component per section
- `src/content.ts`: the eight checks, their example ratings, and client quotes (hidden until there is one)
- `src/components/`: sections, with their content and styles
- `src/styles/global.css`: colours, type and shared styles
- `PRODUCT.md`, `DESIGN.md`, `.impeccable/`: product facts and design record
- `design/`: the original mockup, for reference only (not built or deployed)
