#!/usr/bin/env node
// Renders Datum's icons and social card from the SVGs next to this file, with sharp (already a
// dependency of the site). Writes to docs/brand/export and copies what the site serves to public/.
//
//   node docs/brand/export.mjs

import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
mkdirSync(at('./export'), { recursive: true });

// Each PNG is drawn at its own size from the vector, never scaled down from a bigger one.
// 16 px has its own drawing, snapped to the pixel grid: the gaps close up otherwise.
const render = (svg, box, width, height = width) =>
  sharp(at(`./${svg}`), { density: (72 * width) / box })
    .resize(width, height)
    .png()
    .toBuffer();

const small = [[16, await render('avatar-16.svg', 16, 16)]];
for (const size of [32, 48]) small.push([size, await render('avatar-small.svg', 64, size)]);

const files = {
  'icon-512.png': await render('avatar.svg', 512, 512),
  'icon-tiles-512.png': await render('avatar-tiles.svg', 512, 512),
  'icon-192.png': await render('avatar.svg', 512, 192),
  'apple-touch-icon.png': await render('avatar.svg', 512, 180),
  'social-card.png': await render('social-card.svg', 1200, 1200, 630),
  'favicon.ico': ico(small),
};
for (const [name, data] of Object.entries(files)) writeFileSync(at(`./export/${name}`), data);

copyFileSync(at('./favicon.svg'), at('../../public/favicon.svg'));
for (const name of ['favicon.ico', 'apple-touch-icon.png', 'social-card.png'])
  copyFileSync(at(`./export/${name}`), at(`../../public/${name}`));

/** An .ico file with PNG images inside. */
function ico(images) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(([size, png], i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(size, e);
    head.writeUInt8(size, e + 1);
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(png.length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += png.length;
  });
  return Buffer.concat([head, ...images.map(([, png]) => png)]);
}
