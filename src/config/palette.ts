/*
 * "Forest Heritage", the Grace Furniture palette: earthy, elegant, modern, timeless.
 *
 * These five colours are the only brand colours in the project. Every other shade
 * (text, borders, dark-mode grounds, wood shading) is mixed from them.
 * CSS uses the same values in src/app/globals.css; keep the two in step.
 *
 * This file has no imports so scripts/generate-logos.mts can load it with plain Node.
 */
export const PALETTE = {
  forest: "#2E4A3B", // Forest Green: primary brand colour, logo, buttons
  walnut: "#6B4F3A", // Walnut Brown: wood, secondary text and accents
  sand: "#DCC9A6", // Sand Beige: warm surfaces, dark-mode accent
  ivory: "#F8F6F1", // Ivory Cream: page background, text on dark
  sage: "#A7B087", // Sage Green: highlights, hover states, muted text on dark
} as const;

export type PaletteColor = keyof typeof PALETTE;

/** Colours for each part of the logo. */
export interface LogoPalette {
  green: string;
  grace: string;
  furniture: string;
  rule: string;
  wood: string;
  woodLight: string;
  grain: string;
}

/**
 * Shading for the walnut panel in the emblem: Walnut Brown, a highlight (80% Walnut + 20% Ivory)
 * and grain lines (60% Walnut + 40% black). Precomputed because SVG files cannot use color-mix().
 */
const WOOD = { wood: PALETTE.walnut, woodLight: "#87705F", grain: "#402F23" };

/** Hex logo colours, for static files and image routes where CSS variables do not resolve. */
export const LOGO_HEX: Record<"primary" | "reverse", LogoPalette> = {
  primary: {
    green: PALETTE.forest,
    grace: PALETTE.forest,
    furniture: PALETTE.walnut,
    rule: PALETTE.walnut,
    ...WOOD,
  },
  reverse: {
    green: PALETTE.ivory,
    grace: PALETTE.ivory,
    furniture: PALETTE.sand,
    rule: PALETTE.sand,
    ...WOOD,
  },
};
