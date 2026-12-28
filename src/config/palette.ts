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
  /** All the letters. */
  letters: string;
  /** The drawer and the wardrobe "I". */
  accent: string;
}

/** Hex logo colours, for the static files written by scripts/generate-logos.mts. */
export const LOGO_HEX: Record<"primary" | "reverse", LogoPalette> = {
  primary: { letters: PALETTE.walnut, accent: PALETTE.forest },
  reverse: { letters: PALETTE.ivory, accent: PALETTE.sand },
};
