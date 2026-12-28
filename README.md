# williamtcastro.dev

My personal site: one continuous pen line that draws every place to find me.

**Live:** [williamtcastro.dev](https://williamtcastro.dev)

## Stack

- [Astro](https://astro.build) 4, static output
- Plain CSS, no UI framework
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
├── assets/                  Tile icons (not used by this design)
├── components/
│   └── BentoItem.astro      One link tile (not used by this design)
├── layouts/
│   ├── Layout.astro         HTML shell, colours, analytics
│   └── Legal.astro          Layout for the legal pages
└── pages/
    ├── index.astro          Home page
    ├── privacy.astro
    └── terms.astro
```

## Change the links

Edit the `links` list in `src/pages/index.astro`. Each entry has its position on
the drawing (`left` and `top`, in percent). The drawing is the `line` path.

## Deploy

Every push to `main` deploys to Vercel, which serves the live site. A GitHub
Actions workflow also publishes a copy to GitHub Pages.
