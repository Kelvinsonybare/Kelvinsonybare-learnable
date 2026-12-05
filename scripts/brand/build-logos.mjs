// Builds the LearnAble logo pack: outlined SVGs (no font needed) + PNGs.
// Run: node scripts/brand/build-logos.mjs   (needs python3 with fonttools)
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { sunnyInner, sunnySvg } from "./sunny.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const OUT = "brand/logo";
fs.mkdirSync(OUT, { recursive: true });

/** Outline text in Nunito Black via fontTools (scripts/brand/outline.py). Returns { d, width }. */
function outline(text, x, baseline, size) {
  return JSON.parse(execFileSync("python3", ["scripts/brand/outline.py", text, String(x), String(baseline), String(size)], { encoding: "utf8" }));
}

const COLOURS = {
  full: { learn: "#2B2A33", able: "#276B4A", mono: null, bg: null },
  reverse: { learn: "#FFF8EF", able: "#7FCFA4", mono: null, bg: "#2B2A33" },
  black: { learn: "#2B2A33", able: "#2B2A33", mono: "#2B2A33", bg: null },
  white: { learn: "#FFFFFF", able: "#FFFFFF", mono: "#FFFFFF", bg: "#2B2A33" },
};

function horizontal(c) {
  const size = 78, base = 92, gap = 14;
  const L = outline("Learn", 120 + gap, base, size);
  const A = outline("Able", 120 + gap + L.width - 1, base, size);
  const w = Math.ceil(120 + gap + L.width + A.width + 4);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 120">${sunnyInner("happy", c.mono)}<path d="${L.d}" fill="${c.learn}"/><path d="${A.d}" fill="${c.able}"/></svg>`;
}
function stacked(c) {
  const size = 64;
  const L = outline("Learn", 0, 0, size), A = outline("Able", 0, 0, size);
  const tw = L.width + A.width; const w = Math.ceil(tw) + 8; const x0 = (w - tw) / 2;
  const L2 = outline("Learn", x0, 250, size), A2 = outline("Able", x0 + L.width - 1, 250, size);
  const sc = 1.6, sx = (w - 120 * sc) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 266"><g transform="translate(${sx} 0) scale(${sc})">${sunnyInner("happy", c.mono)}</g><path d="${L2.d}" fill="${c.learn}"/><path d="${A2.d}" fill="${c.able}"/></svg>`;
}
function wordmark(c) {
  const size = 80; const L = outline("Learn", 2, 70, size); const A = outline("Able", 2 + L.width - 1, 70, size);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(L.width + A.width + 6)} 90"><path d="${L.d}" fill="${c.learn}"/><path d="${A.d}" fill="${c.able}"/></svg>`;
}
const appIcon = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="116" fill="#FFD66B"/><circle cx="256" cy="290" r="190" fill="#FFF1C7"/><g transform="translate(76 66) scale(3)">${sunnyInner("happy")}</g></svg>`;

const files = {};
for (const [name, c] of Object.entries(COLOURS)) {
  files[`learnable-logo-horizontal-${name}.svg`] = horizontal(c);
  files[`learnable-logo-stacked-${name}.svg`] = stacked(c);
  files[`learnable-wordmark-${name}.svg`] = wordmark(c);
}
files["learnable-symbol-full.svg"] = sunnySvg("happy");
files["learnable-symbol-black.svg"] = sunnySvg("happy", "#2B2A33");
files["learnable-symbol-white.svg"] = sunnySvg("happy", "#FFFFFF");
files["learnable-app-icon.svg"] = appIcon();
for (const m of ["happy", "cheer", "think", "calm"]) files[`sunny-${m}.svg`] = sunnySvg(m);
for (const [f, svg] of Object.entries(files)) fs.writeFileSync(`${OUT}/${f}`, svg);

// PNG exports
const b = await chromium.launch(); const p = await b.newPage();
for (const f of Object.keys(files)) {
  const svg = files[f]; const [, , vw, vh] = svg.match(/viewBox="([\d.\s-]+)"/)[1].split(/\s+/).map(Number);
  const W = f.includes("app-icon") ? 1024 : 1200; const H = Math.round((W * vh) / vw);
  const dark = f.includes("-white") || f.includes("-reverse");
  await p.setViewportSize({ width: W, height: H });
  await p.setContent(`<html><body style="margin:0;background:${dark ? "#2B2A33" : "transparent"}">${svg.replace("<svg ", `<svg width="${W}" height="${H}" `)}</body></html>`);
  await p.screenshot({ path: `${OUT}/${f.replace(".svg", ".png")}`, omitBackground: !dark });
}
await b.close();
console.log(`Logo pack: ${Object.keys(files).length} SVG + PNG files in ${OUT}/`);
