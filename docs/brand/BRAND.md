# williamtcastro brand

The brand of williamtcastro and its design language, **Datum**: principles, names, voice, the logos,
colour, type and the rules that sit around them. The rules for screens and printed labels are in
[design-system.md](../design/design-system.md); this page points there instead of repeating them.

![Both logos at several sizes and the palette, in Night and Paper](preview/brand.png)

**Decided (owner, 2026-12-31):** the design language is called **Datum**, and williamtcastro.dev
uses it. The logo is the **Datum W** (three triangles), and that choice is final. The **Tile W** is
kept as a second version and never replaces it.

## What it is

williamtcastro is one person's name on the work they put out: a site, tools, hardware hacks and the
labels stuck on them. Datum is how all of it looks.

In engineering drawings, a **datum** is the fixed point every other measurement starts from. It is
marked with a triangle. The logo builds a W around that triangle.

The look comes from **micrographics**: the small, exact details on technical labels, such as specs,
codes, dimensions and callouts. One big thing leads, and small true details sit tightly around it.

## Keep and change

What the brand keeps from the site as it was, and what Datum changed.

| Keep | Change |
| :--- | :--- |
| The dark ground `#13151a` and the orange `#ce5e2f` | Colours are named tokens, each with a Night and a Paper value |
| The bento grid: 672px wide, 14px gaps, 18px corners | A ruler above it and a line of build facts below it |
| "Hi, I'm William" as the biggest thing on the page | The name is flat orange; the gradient is gone |
| One solid orange tile, for the email | Dark text on orange is now a rule, not a one-off |
| Sentence case and plain words | IBM Plex Sans and IBM Plex Mono replace the system font |
| | Link tiles show their real address instead of a company logo |
| | Two logos, a favicon and a social card. Before this, the site had none of its own |

## Principles

| Principle | What it means on a screen or a label |
| :--- | :--- |
| **One loud thing.** Everything else is small. | One `display` name, number or drawing. If two things compete, shrink one. |
| **True or gone.** Every small detail is a real fact. | Versions, sizes, dates and commits come from the source. No invented batch numbers, coordinates, barcodes or safety marks. A fact with no value is left out, not filled in. |
| **One ink, one signal.** Colour means "here". | Write and draw in `ink`. One `signal` fill per screen or label, plus the name in the home page header. |
| **Dense next to empty.** Pack the facts, then stop. | Clusters are tight inside (`space-2`) and have clear space beside them (`space-5` or more). |

When two rules pull apart, the earlier one wins.

## Names

| Name | What it is | How to write it |
| :--- | :--- | :--- |
| `williamtcastro` | The person and the brand | One word, always lowercase, even at the start of a sentence |
| `williamtcastro.dev` | The site | Lowercase. No `https://` in print |
| **Datum** | The design language | Capital D. It names the system, so it stays in docs and code, not on a sticker |
| **Datum W** | The main logo | Three triangles, one of them orange |
| **Tile W** | The second logo | Rounded tiles, one of them orange |
| **Night**, **Paper** | The two themes | Capitals in prose, `night` and `paper` in code |

- In the first person, use "I" and "William". `williamtcastro` is the signature.
- Never shorten the name to initials. The single W belongs to the logos and to project codes.
- **Projects** get plain, lowercase names with hyphens that say what the thing does. A pun needs a
  plain subtitle next to it.

### Project codes

A code is `W`, a three-letter field and a two-digit number: `W-WEB-01`. It goes on labels and in
spec clusters.

| Field | Covers |
| :--- | :--- |
| `WEB` | Sites and web apps |
| `MOB` | Phone and tablet apps |
| `TLS` | Command-line and system tools |
| `HRD` | Hardware, firmware and devices |
| `FIN` | Money and finance projects |
| `LRN` | Study projects |

- Count up inside each field. Never reuse a number, even after a project ends.
- **A code exists only once it is in this list.** Add the row first, then print it.

| Code | Project | Since |
| :--- | :--- | :--- |
| `W-WEB-01` | [williamtcastro.dev](https://williamtcastro.dev) | 2023-08-17 |

## Voice

- **First person, short and friendly.** "Hi, I'm William."
- **Say the plain thing.** "If found, scan this.", not "Help this item return home".
- **Sentence case everywhere.** No all-caps, emoji, exclamation marks or slogans.
- **Facts are a noun and a value,** with no full stop: `Runtime` / `Node 24.22.1`.
- **An error says what to do next** and blames no one.
- **Dates:** `2026-12-28` in data, "December 28, 2026" in sentences.

| Write | Not |
| :--- | :--- |
| Hi, I'm William | Welcome to my digital space! |
| Web & Mobile React Developer | Passionate problem solver & code ninja |
| `Commit` / `f0d7406` | `BUILD NO. 000-X7 // CLASSIFIED` |
| If found, scan this. | Lost? Let's reconnect 🚀 |
| github.com/williamtcastro | Check out my GitHub |

## The logos

There are two. The **Datum W** leads. The **Tile W** is a second version for places with room to
play. Never show both side by side.

### Datum W (the main one)

Two triangles point down and make the W. The orange one standing between them is the datum: the
triangle that marks a starting point in an engineering drawing.

<img src="lockup-paper.svg" alt="The Datum W and the wordmark together" width="420">

| File | What | Use |
| :--- | :--- | :--- |
| [lockup-night.svg](lockup-night.svg), [lockup-paper.svg](lockup-paper.svg) | Datum W and wordmark together | First choice, wherever the name isn't already shown |
| [mark-night.svg](mark-night.svg), [mark-paper.svg](mark-paper.svg) | Datum W alone | Where the name is already on the page |
| [mark-white.svg](mark-white.svg), [mark-black.svg](mark-black.svg) | One colour | Stamps, engraving, single-colour print |
| [wordmark-night.svg](wordmark-night.svg), [wordmark-paper.svg](wordmark-paper.svg) | `williamtcastro` alone | Beside a logo that is already there |
| [avatar.svg](avatar.svg) | One ink on an orange square | Profile pictures, app icons |
| [avatar-small.svg](avatar-small.svg), [avatar-16.svg](avatar-16.svg) | The same with less margin; the second is redrawn for 16 px | Small icons |
| [favicon.svg](favicon.svg) | Turns white in dark browsers | Browser tabs |

### Tile W (the second one)

A W built from the rounded tiles of the home page, with one orange tile at its centre.

<img src="tiles-paper.svg" alt="The Tile W" width="120">

| File | What | Use |
| :--- | :--- | :--- |
| [tiles-night.svg](tiles-night.svg), [tiles-paper.svg](tiles-paper.svg) | Tile W | Stickers, slides, large sizes |
| [tiles-white.svg](tiles-white.svg), [tiles-black.svg](tiles-black.svg) | One colour | Single-colour print |
| [avatar-tiles.svg](avatar-tiles.svg) | On a Night square | A change of profile picture |

| Where | Which logo |
| :--- | :--- |
| Favicon, app icons, link previews, anything official | Datum W |
| Next to the name | Datum W, using the lockup file |
| First time someone meets the brand | Datum W |
| Second sticker, a merch print, a slide background | Tile W |
| Smaller than 32 px | Datum W, always |

`-night` files are white, for dark grounds. `-paper` files are ink, for light grounds. The wordmark's
letters are shapes, so no file needs a font installed.

### Drawing and colours

- **Datum W:** 60 × 38 units. Each side triangle is 28 wide and 38 tall. The orange one starts 4
  units lower, so its point sits inside the W. All sides share one angle and the gaps are equal.
- **Tile W:** a grid of 5 × 5 tiles. Each tile is 11 units with a 2.6 corner and gaps of 1.6.
- **One orange piece,** in `signal`; everything else is `ink`. On an orange ground the whole logo is
  `on-signal`, because orange on orange disappears.

### Clear space and sizes

- **Clear space:** half the logo's height on every side.
- **Smallest Datum W:** 24 px wide on a screen, 8 mm in print. Below that, use the favicon and small
  avatar files. **Never below 16 px.**
- **Smallest Tile W:** 32 px on a screen, 12 mm in print.
- **Lockup:** the Datum W is as tall as the letter "l" and stands on the same baseline. Use the file;
  don't rebuild it.

### Do and don't

| Do | Don't |
| :--- | :--- |
| Use the files as they are | Redraw them, close the gaps or change the angles |
| Pick the `-night` or `-paper` file that fits the ground | Put a logo on a photo; use an avatar there |
| Keep one orange piece, or the whole logo one colour | Recolour the other pieces |
| Keep the clear space | Tuck text or another logo beside it |
| Keep it upright and still | Tilt, animate or outline it |
| Keep the Tile W as the second logo | Put the Tile W next to the name or in the favicon |

## Colour

Two themes from the same names. **Night** is the default and is what the site uses. **Paper** is for
printed labels and light pages. The values live in [tokens.json](tokens.json); the site's copy is
[tokens.css](../../src/styles/tokens.css), and the contrast script fails if they differ.

| Role | Token | Night | Paper |
| :--- | :--- | :--- | :--- |
| Page | `ground` | `#13151a` | `#f4f4f2` |
| Tile | `plate` | `#1d2025` | `#ffffff` |
| Tile, hover | `plate-hover` | `#2f333c` | `#e6e6e3` |
| Text 1, drawings | `ink` | `#ffffff` | `#13151a` |
| Text 2 | `ink-2` | `#c0c5cf` | `#474c57` |
| Text 3, arrows | `ink-3` | `#a3a8b4` | `#5f6571` |
| Hairline (decorative) | `line` | `#3d424d` | `#cfd0d1` |
| The one signal | `signal` | `#ce5e2f` | `#ce5e2f` |
| Signal, hover | `signal-hover` | `#d57d53` | `#d57d53` |
| Signal as small text | `signal-text` | `#d57d53` | `#a13f17` |
| Quiet block beside signal | `signal-tint` | `#eeb193` | `#eeb193` |
| Text on signal | `on-signal` | `#13151a` | `#13151a` |
| Focus outline | `focus` | `#d57d53` | `#a13f17` |

- **`signal` is for one thing.** On the site that is the email tile. It also colours one piece of the
  logo and the name in the header, where the text is 24px or bigger.
- **Small orange text is `signal-text`.** Plain `signal` is too weak for small text on a tile
  (4.10:1 in Night).
- **Text on orange is `on-signal`, never white.** White reaches only 3.99:1.
- **`line` is decoration.** Lines that measure or point are `ink`.
- **There are no status colours yet.** The site has nothing that succeeds or fails. If that changes,
  add tokens with a word or icon beside each colour, and keep warning well apart from `signal`.

### Contrast

Computed by [contrast.mjs](contrast.mjs) from tokens.json (`node docs/brand/contrast.mjs`, which
exits 1 if a pair fails): WCAG 4.5:1 for text, and 3:1 for marks, large text and the focus ring, in
both themes. `line` is decorative and has no minimum.

<!-- Output of node docs/brand/contrast.mjs; rerun and paste when tokens.json changes. -->

| Pair | Needs | Night | Paper |
| :--- | :--- | :--- | :--- |
| `ink` on `ground` | 4.5:1 | 18.26:1 | 16.58:1 |
| `ink` on `plate` | 4.5:1 | 16.34:1 | 18.26:1 |
| `ink` on `plate-hover` | 4.5:1 | 12.65:1 | 14.60:1 |
| `ink-2` on `ground` | 4.5:1 | 10.55:1 | 7.82:1 |
| `ink-2` on `plate` | 4.5:1 | 9.43:1 | 8.61:1 |
| `ink-2` on `plate-hover` | 4.5:1 | 7.31:1 | 6.88:1 |
| `ink-3` on `ground` | 4.5:1 | 7.67:1 | 5.32:1 |
| `ink-3` on `plate` | 4.5:1 | 6.86:1 | 5.86:1 |
| `ink-3` on `plate-hover` | 4.5:1 | 5.31:1 | 4.68:1 |
| `signal-text` on `ground` | 4.5:1 | 5.99:1 | 5.89:1 |
| `signal-text` on `plate` | 4.5:1 | 5.36:1 | 6.48:1 |
| `on-signal` on `signal` | 4.5:1 | 4.58:1 | 4.58:1 |
| `on-signal` on `signal-hover` | 4.5:1 | 5.99:1 | 5.99:1 |
| `on-signal` on `signal-tint` | 4.5:1 | 9.87:1 | 9.87:1 |
| `signal` on `ground` | 3:1 | 4.58:1 | 3.62:1 |
| `signal` on `plate` | 3:1 | 4.10:1 | 3.99:1 |
| `focus` on `ground` | 3:1 | 5.99:1 | 5.89:1 |
| `focus` on `plate` | 3:1 | 5.36:1 | 6.48:1 |

## Type

- **IBM Plex Sans** for words, **IBM Plex Mono** for facts. The pair was drawn together, so a
  version number sits next to a sentence without looking borrowed.
- Both are SIL Open Font Licence 1.1 and self-hosted: the site makes no request to a font service.
  The licence is in [src/assets/fonts](../../src/assets/fonts/LICENSE.txt).
- The scale and when to use each style: [design-system.md, Type](../design/design-system.md#type).
- Any new font must be equally open, self-hosted and there for a reason these two can't cover.

## Other rules

Short rules. Where design-system.md has the rule in full, it is the source.

| Topic | Rule | Source |
| :--- | :--- | :--- |
| Layout | One 672px column of tiles, 14px apart | [Layout](../design/design-system.md#layout) |
| Shape | Screens are soft (18px tiles). Drawn things are square | [Shape](../design/design-system.md#shape) |
| Depth | No shadows, no gradients. Ground, plate, and nothing above | [Colour on screens](../design/design-system.md#colour-on-screens) |
| Lines | One stroke weight per drawing: 1.5px on screens, 0.2 mm in print | [Micrographics](../design/design-system.md#micrographics) |
| Symbols | Six, on a 20px grid. No emoji, no icon where a word works | [Symbols](../design/design-system.md#symbols) |
| Motion | Tiles react to you. Nothing moves by itself | [Motion](../design/design-system.md#motion) |
| Labels | True size, true facts, 5 pt or bigger | [Printed labels](../design/design-system.md#printed-labels) |
| Other companies' logos | Leave them out where a name or address works. Otherwise keep their own colours, 44px, never beside our logo | here |

## Exports

Rendered from the SVGs by [export.mjs](export.mjs) (`node docs/brand/export.mjs`), with `sharp`,
which the site already uses. Each PNG is drawn at its own size from the vector. The script also
copies the files the site serves into `public/`.

| File | Size | What | Served |
| :--- | :--- | :--- | :--- |
| [favicon.ico](export/favicon.ico) | 16, 32, 48 | Icon for browsers that skip SVG | Yes |
| [favicon.svg](favicon.svg) | any | Browser tab | Yes |
| [apple-touch-icon.png](export/apple-touch-icon.png) | 180 | iPhone home screen; iOS rounds it | Yes |
| [social-card.png](export/social-card.png) | 1200 × 630 | Link previews (`og:image`) | Yes |
| [icon-192.png](export/icon-192.png), [icon-512.png](export/icon-512.png) | 192, 512 | Profile pictures and listings | No |
| [icon-tiles-512.png](export/icon-tiles-512.png) | 512 | Tile W profile picture | No |

![Social card](export/social-card.png)

## Changing the brand

1. Change the value in `tokens.json` and in `src/styles/tokens.css`.
2. Run `node docs/brand/contrast.mjs` and paste its table above.
3. If a colour in the logos changed, edit the SVGs and run `node docs/brand/export.mjs`.
4. Update the tables here, then the rules in design-system.md.
