#!/usr/bin/env node
// Checks Datum's values in tokens.json:
// 1. every pair in `contrast.pairs` meets its WCAG minimum (4.5:1 text, 3:1 marks) in both themes;
// 2. src/styles/tokens.css carries the same colours, spacing, radii, stroke and type.
// Prints the Markdown table that BRAND.md carries; exits 1 if anything fails.
//
//   node docs/brand/contrast.mjs

import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const tokens = JSON.parse(read('./tokens.json'));
const css = read('../../src/styles/tokens.css');
const themes = tokens.color.themes;
const colors = new Map(tokens.color.tokens.map((t) => [t.name, t.value]));
const problems = [];

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const lines = [
  `| Pair | Needs | ${themes.map((t) => t.name).join(' | ')} |`,
  `| :--- | :--- |${' :--- |'.repeat(themes.length)}`,
];
for (const { fg, bg, min } of tokens.contrast.pairs) {
  const needs = tokens.contrast[min];
  const cells = themes.map(({ id }) => {
    const r = ratio(colors.get(fg)[id], colors.get(bg)[id]);
    if (r < needs) problems.push(`${id}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${needs}:1`);
    return `${r.toFixed(2)}:1`;
  });
  lines.push(`| \`${fg}\` on \`${bg}\` | ${needs}:1 | ${cells.join(' | ')} |`);
}

const has = (where, text, name) => {
  if (!where.includes(text)) problems.push(`tokens.css does not have ${name} as "${text}"`);
};
for (const { id } of themes) {
  const block = css.split(`[data-theme='${id}'] {`)[1]?.split('}')[0] ?? '';
  for (const [name, value] of colors) has(block, `--${name}: ${value[id]};`, `${id} ${name}`);
}
for (const family of ['spacing', 'radius', 'stroke'])
  for (const { name, value } of tokens[family].tokens) has(css, `--${name}: ${value};`, name);
for (const group of tokens.type.groups)
  for (const s of group.styles) {
    const block = css.split(`\n.${s.name} {`)[1]?.split('}')[0] ?? '';
    has(block, `font: ${s.fontWeight} ${s.fontSize} / ${s.lineHeight} var(--font-${group.family});`, `.${s.name}`);
    if (s.letterSpacing) has(block, `letter-spacing: ${s.letterSpacing};`, `.${s.name}`);
  }

console.log(lines.join('\n'));
if (problems.length) {
  console.error(`\n${problems.join('\n')}`);
  process.exit(1);
}
