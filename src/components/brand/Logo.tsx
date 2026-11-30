import type { SVGProps } from "react";
import {
  EMBLEM,
  FURNITURE_PATH,
  GRACE_PATH,
  LAYOUTS,
  WORDMARK_VIEWBOX,
  type LogoLayout,
  type LogoTone,
} from "./logo-paths";
import { LOGO_HEX, type LogoPalette } from "@/config/palette";

export type { LogoLayout, LogoTone };

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** `stacked` is the full logo, `horizontal` suits headers, `wordmark` is the name alone. */
  layout?: LogoLayout;
  /** `primary` for ivory or sand surfaces, `reverse` for forest or walnut surfaces, `current` to inherit `color`. */
  tone?: LogoTone;
  /** Explicit colours, overriding `tone`. Use `LOGO_HEX` in image routes, where CSS variables do not resolve. */
  palette?: LogoPalette;
}

const palettes: Record<LogoTone, LogoPalette> = {
  primary: {
    ...LOGO_HEX.primary,
    green: "var(--color-forest)",
    grace: "var(--color-forest)",
    furniture: "var(--color-walnut)",
    rule: "var(--color-walnut)",
  },
  reverse: {
    ...LOGO_HEX.reverse,
    green: "var(--color-ivory)",
    grace: "var(--color-ivory)",
    furniture: "var(--color-sand)",
    rule: "var(--color-sand)",
  },
  current: {
    green: "currentColor",
    grace: "currentColor",
    furniture: "currentColor",
    rule: "currentColor",
    wood: "currentColor",
    woodLight: "currentColor",
    grain: "transparent",
  },
};

export const getLogoPalette = (tone: LogoTone) => palettes[tone];

/** The G, walnut plank and serif crossbar, drawn in the emblem's 0-100 grid. Place it inside an <svg>. */
export function EmblemShapes({ palette }: { palette: LogoPalette }) {
  return (
    <>
      <path fill={palette.wood} d={EMBLEM.wood} />
      <path fill={palette.woodLight} d={EMBLEM.woodLight} />
      <path
        fill="none"
        stroke={palette.grain}
        strokeOpacity={0.5}
        strokeWidth={0.7}
        d={EMBLEM.grain}
      />
      <path fill={palette.green} d={EMBLEM.g} />
      <path fill={palette.green} d={EMBLEM.bar} />
    </>
  );
}

/** The Grace Furniture logo. Text is outlined Cinzel, so it never depends on web fonts. */
export function Logo({
  layout = "stacked",
  tone = "primary",
  palette,
  ...props
}: LogoProps) {
  const p = palette ?? palettes[tone];

  if (layout === "wordmark") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={WORDMARK_VIEWBOX}
        role="img"
        aria-label="Grace Furniture"
        {...props}
      >
        <path fill={p.grace} d={GRACE_PATH} />
        <path fill={p.furniture} d={FURNITURE_PATH} />
      </svg>
    );
  }

  const l = LAYOUTS[layout];
  const [ry, lx1, lx2, rx1, rx2] = l.rules;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={l.viewBox}
      role="img"
      aria-label="Grace Furniture"
      {...props}
    >
      <g transform={`translate(${l.emblem.x} ${l.emblem.y}) scale(${l.emblem.scale})`}>
        <EmblemShapes palette={p} />
      </g>
      <path
        fill={p.grace}
        transform={`translate(${l.grace.x} ${l.grace.y}) scale(${l.grace.scale})`}
        d={GRACE_PATH}
      />
      <path
        fill={p.furniture}
        transform={`translate(${l.furniture.x} ${l.furniture.y}) scale(${l.furniture.scale})`}
        d={FURNITURE_PATH}
      />
      <g stroke={p.rule} strokeWidth={layout === "stacked" ? 1.4 : 0.9}>
        <line x1={lx1} y1={ry} x2={lx2} y2={ry} />
        <line x1={rx1} y1={ry} x2={rx2} y2={ry} />
      </g>
    </svg>
  );
}
