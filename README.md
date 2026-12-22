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

## Layout

- `src/pages/index.astro`: the page, one component per section
- `src/components/`: sections, with their content and styles
- `src/styles/global.css`: colours, type and shared styles
- `design/`: the original design mockup, for reference only (not built or deployed)
