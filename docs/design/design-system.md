# Datum design system

The rules every page of williamtcastro.dev and every printed label follows. Tokens live in
[src/styles/tokens.css](../../src/styles/tokens.css); components in
[src/components](../../src/components). When something new is needed, add it here and as a
component, not as one-off styles in a page.

The brand (principles, names, voice, the logos, the palette and its contrast table) is in
[BRAND.md](../brand/BRAND.md). This page keeps the working rules.

## Current pages

| Page | Desktop | Phone | The idea behind it |
| :--- | :--- | :--- | :--- |
| Home | [picture](examples/home-desktop.png) | [picture](examples/home-phone.png) | Who this is and where else to find them, on one screen |
| Home, keyboard focus | [picture](examples/home-focus.png) | | You can always see where you are |
| Privacy, Terms | | [picture](examples/privacy-phone.png) | The text is the loud thing, so there are no details around it |

![The home page](examples/home-desktop.png)

## Colour on screens

- **Two layers.** `ground` is the page and `plate` is a tile on it. Nothing sits on top of a tile.
- **Three text levels.** `ink` for names and headings, `ink-2` for supporting copy, `ink-3` for
  addresses, dates and spec keys.
- **One `signal` fill per screen**, for the action you most want. On the home page that is the email.
- **Depth comes from fill.** No shadows, gradients, blur or see-through layers.
- **Night is fixed on the site.** It doesn't follow the visitor's light or dark setting. To make one
  part light, put `data-theme="paper"` on it, give it `background: var(--ground)` and
  `color: var(--ink)`, and every token inside follows.
- **Never write a hex value in a component.** Two places can't read a token and repeat it: the
  `theme-color` tag in `Layout.astro` and the SVG files.

## Type

Seven styles, each a class with the same name.

| Class | Font | Size / line | Weight | Use |
| :--- | :--- | :--- | :--- | :--- |
| `display` | Sans | 56px / 1 | 700 | The one loud thing. Shrinks to 32px on phones |
| `title` | Sans | 32px / 1.2 | 700 | The heading of a reading page |
| `heading` | Sans | 20px / 1.3 | 600 | Section headings |
| `body` | Sans | 17px / 1.6 | 400 | Sentences. Also the page default |
| `label` | Sans | 16px / 1.3 | 600 | Tile names, navigation |
| `data` | Mono | 14px / 1.5 | 400 | Spec values, codes, versions |
| `micro` | Mono | 12px / 1.4 | 400 | Spec keys, addresses, dimensions |

- **12px is the floor** on screens.
- **Mono is for facts**: things someone could copy or check. Never a sentence. The one exception is
  a short dated line such as "Last updated: December 18, 2026".
- **One `display` per page**, and it is the `h1`. A reading page uses `title` for its `h1` instead.
- **Keep reading lines under about 75 characters.** The 680px column does this.
- `display` and `title` have tight tracking (-0.025em and -0.015em). Don't tighten anything smaller.

## Spacing

| Token | Value | Use |
| :--- | :--- | :--- |
| `space-1` | 4px | Between a spec key and its value |
| `space-2` | 8px | Inside a dense cluster |
| `space-gap` | 14px | Between tiles |
| `space-tile` | 20px | Padding inside a tile, columns in a spec cluster |
| `space-5` | 32px | The least empty space beside a cluster |
| `space-6` | 56px | Between sections, and above a reading page |

The header tile uses 22px padding and 10px between its two lines. Both come from the original site.

## Shape

| Token | Value | Use |
| :--- | :--- | :--- |
| `radius-tile` | 18px | Tiles and the header |
| `radius-icon` | 10px | A picture inside a tile |
| `radius-mark` | 0 | The Datum W, frames, QR codes and label edges |
| `stroke-line` | 1.5px | Rulers, rules, callouts and frames |

**Screens are soft and drawn things are square.** A tile is something you press. A ruler, a frame or
the Datum W is a drawing. The Tile W has round corners because it is made of tiles.

## Layout

| Width | Grid |
| :--- | :--- |
| 720px and up | Three columns in a 672px grid, centred, with the ruler above |
| 701 to 719px | The same three columns, without the ruler |
| 700px and down | Two columns, 12px gaps. The third tile takes a full row |

- The page keeps a 16px margin at the sides and has been checked down to 320px with no sideways
  scrolling.
- The grid sits in the middle of the window, and the page scrolls when the window is short.
- Reading pages use one 680px column with 20px side padding, starting at the top.
- Order on the page is the order for keyboards and screen readers. Don't rearrange with CSS alone.

## Components

### Header

The first tile. Two lines: the greeting in `display` and what you do in `body`, `ink-2`.

- Only the name is `signal`.
- At least 176px tall (160px on phones), with the text at the bottom.

### Link tile (`BentoItem`)

One link. The real address sits at the top in `micro`, the name at the bottom in `label`, with an
arrow.

```astro
<BentoItem
  gridArea="github"
  url="https://github.com/williamtcastro"
  label="GitHub"
  detail="github.com/williamtcastro"
/>
```

| Prop | What |
| :--- | :--- |
| `gridArea` | Its place in the grid. Add the same name to both `grid-template-areas` blocks |
| `url` | Links starting with `http` open in a new tab |
| `label` | The name people know it by |
| `detail` | The real address. Leave it out if there's nothing true to add |
| `accent` | The orange tile. One per page |

| State | Look |
| :--- | :--- |
| Rest | `plate` |
| Hover | `plate-hover`; the arrow moves 3px up and right |
| Pressed | Scales to 0.98 |
| Keyboard focus | 3px `focus` outline, 3px away |
| Accent, accent hover | `signal`, `signal-hover`; text and arrow in `on-signal` |

- The whole tile is the link. Don't put a second link or a button inside.
- A long address wraps after a slash, never in the middle of a name, down to 320px.
- `detail` is the public address, not a tracking link or an invite code.

### Ruler (`Ruler`)

A dimension line that states the real width of what is under it.

```astro
<Ruler size="672 px" />
```

- **Measure first.** Hide it at widths where the number stops being true. The home page hides it
  below 720px.
- It is hidden from screen readers, so never put information only there.
- It isn't a divider. Use space for that, or a `line` rule.

### Spec cluster (`Spec`)

A small table of true facts, with a rule above it.

```astro
<Spec facts={[['Code', 'W-WEB-01'], ['Commit', commit]]} />
```

- Four facts on a page, up to eight on a label.
- **A fact with no value disappears.** Nothing is filled in to keep the row even.
- Build facts come from [src/build-facts.ts](../../src/build-facts.ts): the Node version running the
  build and the commit it came from. The Astro version comes from Astro itself. Nobody types them.
- In local development the commit is the last one made, not your unsaved work.
- Keep secrets out: no hostnames, paths, usernames or internal project names.

### Reading page (`Legal` layout)

A `title`, a dated `micro` line, paragraphs in `body`, and links at the end.

- No ruler, spec cluster or frames.
- Links are `signal-text` and always underlined, so colour is never the only sign.

## Micrographics

The small technical details that give Datum its look. The ruler and spec cluster above are two. The
next two are drawn and ready but **not on the site yet**; build them as components when a page needs
them.

| Piece | What it does | Rules |
| :--- | :--- | :--- |
| **Frame** | Four 14px crop corners around one thing | 28px padding, `ink`. Never nested or repeated down a page |
| **Callouts** | A line drawing with numbered leaders to real parts | One stroke weight, no fills, a 3px dot on each part, six callouts at most, labels lined up on one edge |

**How much is enough:** one ruler, one spec cluster and one address per tile is the most a screen
takes. If you notice the details before the loud thing, remove one.

**Before adding a detail, ask:**

1. Is it true, and will it stay true without someone remembering to edit it?
2. Could a curious visitor use it or check it?
3. Is there still empty space next to it?

If any answer is no, leave it out.

## Symbols

Six line drawings on a 20px grid, in [docs/brand/symbols](../brand/symbols), each in `-night` and
`-paper`.

| Symbol | Means |
| :--- | :--- |
| `arrow-out` | This opens something else |
| `cross` | A corner or a centre |
| `crop-corner` | One corner of a frame |
| `dimension` | A measured width |
| `leader` | This label belongs to that part |
| `datum` | The starting point in a drawing |

- They are 1.5px with square ends. The arrow is 2px with round ends, because it is part of something
  you press.
- In the site, draw symbols as inline SVG with a token for the stroke, and add `aria-hidden="true"`
  when there is a word beside them.
- No emoji and no icon library. If you need a seventh symbol, try a word first.

## Motion

- **Tiles react to you:** the fill and arrow change over 200ms, `ease-out`.
- **Nothing moves by itself.** No entrance animations, loops or scroll effects.
- With reduced motion on, the fill still changes but nothing moves.

## Accessibility

- Text is 4.5:1 or better in both themes, large text and marks 3:1. The numbers are in
  [BRAND.md, Contrast](../brand/BRAND.md#contrast).
- Every link shows the focus outline. Never remove it.
- Every tile is at least 60px tall, well over the usual 44px target.
- One `h1` per page. The page language is set to `en`.
- Decoration (the ruler, arrows) is hidden from screen readers. Facts are a real `dl` list.

## Copy

- Sentence case. Names keep their own spelling: GitHub, CarThing Hax.
- A tile's label is the place's name, not an instruction: "GitHub", not "Visit my GitHub".
- Spec keys are one or two words: `Built with`, `Runtime`.
- The rest of the voice is in [BRAND.md, Voice](../brand/BRAND.md#voice).

## Printed labels

Labels are drawn at true size: one unit in the file is 1 mm. The text is already shapes, so the
printer needs no fonts.

| Label | Size | Loud thing | Stock |
| :--- | :--- | :--- | :--- |
| [Project label](../brand/labels/project-label-90x65.svg) | 90 × 65 mm | The project's number | Paper, ink and one orange part |
| [Round sticker](../brand/labels/round-sticker-60.svg) | 60 mm | The Datum W, or the Tile W in [the second version](../brand/labels/round-sticker-tiles-60.svg) | Orange, one ink |
| [Property label](../brand/labels/property-label-90x40.svg) | 90 × 40 mm | "If found, scan this." | Night, with a paper strip to write on |

<img src="../brand/labels/project-label-90x65.svg" alt="Project label for W-WEB-01" width="520">

<img src="../brand/labels/round-sticker-60.svg" alt="Round sticker" width="240"> <img src="../brand/labels/round-sticker-tiles-60.svg" alt="Round sticker with the Tile W" width="240"> <img src="../brand/labels/property-label-90x40.svg" alt="Property label" width="360">

### What goes where

| Slot on the project label | Content |
| :--- | :--- |
| Top line | `williamtcastro` on the left, the project code on the right |
| Loud | The two digits of the code |
| Drawing | A line drawing of the real thing, with at least one true dimension |
| Signal | One filled part of the drawing |
| Specs | Up to eight facts in two rows: key in Regular, value in Medium |

- **Round sticker:** the ring says the domain and the job title, nothing else.
- **Property label:** the QR code holds `https://williamtcastro.dev`. The strip is for a pen: the
  item, then its code. No phone number or home address.

### Smallest sizes

| | Dark on light | Light on dark |
| :--- | :--- | :--- |
| Text | 5 pt (1.76 mm) | 6 pt (2.12 mm) |
| Lines | 0.2 mm (0.57 pt) | 0.3 mm (0.85 pt) |
| QR code | 0.6 mm squares, 4 squares of clear space | Never light on dark |

- These clear the digital and flexo limits of one label printer,
  [Amherst Label](https://inovarpackaging.com/wp-content/uploads/2024/07/AL-ART-SPECIFICATIONS-2024-1.pdf).
  Others can be stricter, so ask yours.
- One loud size and one tiny size per label.
- **Tiny text is one solid ink.** Greys are printed as dots and can blur, so labels never use `ink-2`
  or `ink-3`.
- On a 203 dpi thermal printer, go up to at least 7 pt.

### Before you print

1. Update the facts. The project label carries a commit and dates.
2. Print it at 100% and read it at arm's length.
3. Scan the QR code from the printed copy, not the screen.
4. Ask about bleed. The files stop at the cut line, so Night and orange labels usually need about
   1.6 mm more colour on each side.
5. Match `#ce5e2f` to a solid spot ink for the orange stock.

### Leave off

- CE, recycling and care symbols, unless the item legally carries them.
- Barcodes that don't scan to anything.
- Any code that isn't in [the list](../brand/BRAND.md#project-codes).

**Status:** the QR code has been read from the file. No label has been test-printed yet.

## Icons and link previews

`Layout.astro` sets these on every page. The files come from
[export.mjs](../brand/export.mjs), so change the SVGs in `docs/brand`, not the files in `public/`.

| Where | File |
| :--- | :--- |
| Browser tab | `favicon.svg`, or `favicon.ico` where SVG isn't supported |
| iPhone home screen | `apple-touch-icon.png` |
| Link previews | `social-card.png`, 1200 × 630 |
| Phone browser bar | `theme-color`, the Night `ground` |

## Weight

- Four font files, about 74 KB together. The bold one is preloaded because the headline uses it. A
  fifth weight needs a good reason.
- No client-side JavaScript except the analytics script.
- Fonts, icons and pictures come from the site itself, never from another company's server.

## Checklist

Before a change goes live:

- [ ] One loud thing, one `signal` fill
- [ ] Every small detail is true and comes from a source
- [ ] No hex values or one-off font sizes in the component
- [ ] `node docs/brand/contrast.mjs` passes
- [ ] `pnpm build` passes
- [ ] Looked at 1280px, 390px and 320px wide
- [ ] Reached every link with the Tab key and saw the outline
- [ ] New pictures in `docs/design/examples` if the page looks different
- [ ] This page and BRAND.md still match the site
