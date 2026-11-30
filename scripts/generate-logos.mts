/**
 * Writes the static logo files (public/logo/*.svg and src/app/icon.svg) from the
 * same geometry the React components use. Run after changing logo-paths.ts:
 *   node scripts/generate-logos.mts
 */
import { writeFileSync } from "node:fs";
import {
  EMBLEM,
  EMBLEM_VIEWBOX,
  FURNITURE_PATH,
  GRACE_PATH,
  LAYOUTS,
} from "../src/components/brand/logo-paths.ts";
import { LOGO_HEX, PALETTE, type LogoPalette } from "../src/config/palette.ts";

const emblem = (p: LogoPalette) => `
  <path fill="${p.wood}" d="${EMBLEM.wood}"/>
  <path fill="${p.woodLight}" d="${EMBLEM.woodLight}"/>
  <path fill="none" stroke="${p.grain}" stroke-opacity="0.5" stroke-width="0.7" d="${EMBLEM.grain}"/>
  <path fill="${p.green}" d="${EMBLEM.g}"/>
  <path fill="${p.green}" d="${EMBLEM.bar}"/>`;

const svg = (viewBox: string, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Grace Furniture">
  <title>Grace Furniture</title>${body}
</svg>
`;

const lockup = (layout: keyof typeof LAYOUTS, p: LogoPalette) => {
  const l = LAYOUTS[layout];
  const [y, a1, a2, b1, b2] = l.rules;
  const w = layout === "stacked" ? 1.4 : 0.9;
  return svg(
    l.viewBox,
    `
  <g transform="translate(${l.emblem.x} ${l.emblem.y}) scale(${l.emblem.scale})">${emblem(p)}
  </g>
  <path fill="${p.grace}" transform="translate(${l.grace.x} ${l.grace.y}) scale(${l.grace.scale})" d="${GRACE_PATH}"/>
  <path fill="${p.furniture}" transform="translate(${l.furniture.x} ${l.furniture.y}) scale(${l.furniture.scale})" d="${FURNITURE_PATH}"/>
  <g stroke="${p.rule}" stroke-width="${w}"><line x1="${a1}" y1="${y}" x2="${a2}" y2="${y}"/><line x1="${b1}" y1="${y}" x2="${b2}" y2="${y}"/></g>`,
  );
};

const out: Record<string, string> = {
  "public/logo/grace-furniture.svg": lockup("stacked", LOGO_HEX.primary),
  "public/logo/grace-furniture-reverse.svg": lockup("stacked", LOGO_HEX.reverse),
  "public/logo/grace-furniture-horizontal.svg": lockup("horizontal", LOGO_HEX.primary),
  "public/logo/grace-furniture-horizontal-reverse.svg": lockup(
    "horizontal",
    LOGO_HEX.reverse,
  ),
  "public/logo/grace-g.svg": svg(EMBLEM_VIEWBOX, emblem(LOGO_HEX.primary)),
  "public/logo/grace-g-reverse.svg": svg(EMBLEM_VIEWBOX, emblem(LOGO_HEX.reverse)),
  "src/app/icon.svg": svg(
    "0 0 64 64",
    `
  <rect width="64" height="64" rx="12" fill="${PALETTE.ivory}"/>
  <g transform="translate(3.5 3.5) scale(0.6) translate(-5 -5)">${emblem(LOGO_HEX.primary)}
  </g>`,
  ),
};

for (const [file, content] of Object.entries(out)) {
  writeFileSync(file, content);
  console.log("wrote", file);
}
