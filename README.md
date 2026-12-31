# williamtcastro.dev

My personal site: a small dark bento grid with my links and email.

**Live:** [williamtcastro.dev](https://williamtcastro.dev)

## Stack

- [Astro](https://astro.build) 4, static output
- Plain CSS, no UI framework
- IBM Plex Sans and Mono, self-hosted
- [Umami](https://umami.is) for analytics

## Run it locally

You need Node 24 and pnpm 9.

```bash
pnpm install
pnpm dev
```

The dev server prints its address, by default <http://localhost:4321>.

| Command        | What it does                    |
| :------------- | :------------------------------ |
| `pnpm dev`     | Start the dev server            |
| `pnpm build`   | Build the site into `dist/`     |
| `pnpm preview` | Serve the built site locally    |

## Where things are

```
src/
├── assets/fonts/            IBM Plex, self-hosted
├── build-facts.ts           Commit and Node version of the build
├── components/
│   ├── BentoItem.astro      One link tile
│   ├── Ruler.astro          The dimension line
│   └── Spec.astro           The line of build facts
├── layouts/
│   ├── Layout.astro         HTML shell, icons, analytics
│   └── Legal.astro          Layout for the legal pages
├── pages/
│   ├── index.astro          Home page
│   ├── privacy.astro
│   └── terms.astro
└── styles/
    ├── tokens.css           Colours, type, spacing
    └── base.css             Page defaults
docs/
├── brand/BRAND.md           Name, voice, mark, colour
└── design/design-system.md  Rules for pages and labels
```

## Design

The site uses **Datum**, my design language. Start with
[docs/brand/BRAND.md](docs/brand/BRAND.md), then
[docs/design/design-system.md](docs/design/design-system.md).

```bash
node docs/brand/contrast.mjs   # check colours and tokens
node docs/brand/export.mjs     # redraw the icons and social card
```

## Add or change a tile

1. Add a `<BentoItem>` in `src/pages/index.astro`:

   ```astro
   <BentoItem
     gridArea="blog"
     url="https://example.com"
     label="Blog"
     detail="example.com"
   />
   ```

2. Add the same `gridArea` name to both `grid-template-areas` blocks in that
   file: one for desktop, one for phones.

`detail` is the real address, shown small at the top. `accent` makes the tile
solid orange; use it once.

## Deploy

Every push to `main` deploys to Vercel, which serves the live site. A GitHub
Actions workflow also publishes a copy to GitHub Pages.
