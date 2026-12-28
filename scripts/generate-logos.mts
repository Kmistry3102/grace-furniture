/**
 * Writes the static logo files (public/logo/*.svg) from the same geometry the React
 * components use. Run after changing logo-paths.ts:
 *   node scripts/generate-logos.mts
 * The favicon, app icons and share image in src/app are supplied artwork, not generated.
 */
import { writeFileSync } from "node:fs";
import {
  DRAWER_PATH,
  FURNITURE_PATHS,
  GRACE_PATHS,
  LAYOUTS,
  MARK_DRAWER_PATH,
  MARK_PATHS,
  MARK_VIEWBOX,
  WARDROBE_PATH,
  type LogoLayout,
} from "../src/components/brand/logo-paths.ts";
import { LOGO_HEX, type LogoPalette } from "../src/config/palette.ts";

const shapes = (paths: readonly string[], color: string) =>
  paths.map((d) => `\n  <path fill="${color}" fill-rule="evenodd" d="${d}"/>`).join("");

const svg = (viewBox: string, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Grace Furniture">
  <title>Grace Furniture</title>${body}
</svg>
`;

const logo = (layout: LogoLayout, p: LogoPalette) => {
  const { viewBox, furniture } = LAYOUTS[layout];
  const grace = shapes(GRACE_PATHS, p.letters) + shapes([DRAWER_PATH], p.accent);
  const word = shapes(FURNITURE_PATHS, p.letters) + shapes([WARDROBE_PATH], p.accent);
  return svg(
    viewBox,
    grace + (furniture ? `\n  <g transform="${furniture}">${word}\n  </g>` : word),
  );
};
const mark = (p: LogoPalette) =>
  svg(MARK_VIEWBOX, shapes(MARK_PATHS, p.letters) + shapes([MARK_DRAWER_PATH], p.accent));

for (const [tone, suffix] of [
  ["primary", ""],
  ["reverse", "-reverse"],
] as const) {
  const p = LOGO_HEX[tone];
  const out = {
    [`public/logo/grace-furniture${suffix}.svg`]: logo("stacked", p),
    [`public/logo/grace-furniture-inline${suffix}.svg`]: logo("inline", p),
    [`public/logo/grace-g${suffix}.svg`]: mark(p),
  };
  for (const [file, content] of Object.entries(out)) {
    writeFileSync(file, content);
    console.log("wrote", file);
  }
}
