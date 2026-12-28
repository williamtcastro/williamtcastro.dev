# williamtcastro.dev

My personal site: a small dark bento grid with my links and email.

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
├── assets/                  Tile icons
├── components/
│   └── BentoItem.astro      One link tile
├── layouts/
│   ├── Layout.astro         HTML shell, colours, analytics
│   └── Legal.astro          Layout for the legal pages
└── pages/
    ├── index.astro          Home page
    ├── privacy.astro
    └── terms.astro
```

## Add or change a tile

1. Put the icon in `src/assets/`.
2. Add a `<BentoItem>` in `src/pages/index.astro`:

   ```astro
   <BentoItem
     gridArea="blog"
     url="https://example.com"
     label="Blog"
     icon={blogIcon}
   />
   ```

3. Add the same `gridArea` name to both `grid-template-areas` blocks in that
   file: one for desktop, one for phones.

Props: `rounded` rounds the icon's corners, and `accent` makes the tile solid
orange.

## Deploy

Every push to `main` deploys to Vercel, which serves the live site. A GitHub
Actions workflow also publishes a copy to GitHub Pages.
