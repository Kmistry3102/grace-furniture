import type { SVGProps } from "react";
import {
  DRAWER_PATH,
  FURNITURE_PATHS,
  GRACE_PATHS,
  LAYOUTS,
  WARDROBE_PATH,
  type LogoLayout,
  type LogoTone,
} from "./logo-paths";
import type { LogoPalette } from "@/config/palette";

export type { LogoLayout, LogoTone };

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** `stacked` is the main logo; `inline` puts both words on one line, for headers. */
  layout?: LogoLayout;
  /** `primary` for ivory or sand surfaces, `reverse` for forest or walnut surfaces, `current` to inherit `color`. */
  tone?: LogoTone;
}

const palettes: Record<LogoTone, LogoPalette> = {
  primary: { letters: "var(--walnut)", accent: "var(--forest)" },
  reverse: { letters: "var(--ivory)", accent: "var(--sand)" },
  current: { letters: "currentColor", accent: "currentColor" },
};

export const getLogoPalette = (tone: LogoTone) => palettes[tone];

/** One logo outline. Colours go through `style` because var() does not work in SVG attributes. */
export function LogoShape({ d, color }: { d: string; color: string }) {
  return <path d={d} fillRule="evenodd" style={{ fill: color }} />;
}

/** The full Grace Furniture logo. */
export function Logo({ layout = "stacked", tone = "primary", ...props }: LogoProps) {
  const { letters, accent } = palettes[tone];
  const { viewBox, furniture } = LAYOUTS[layout];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role="img"
      aria-label="Grace Furniture"
      {...props}
    >
      {GRACE_PATHS.map((d) => (
        <LogoShape key={d} d={d} color={letters} />
      ))}
      <LogoShape d={DRAWER_PATH} color={accent} />
      <g transform={furniture}>
        {FURNITURE_PATHS.map((d) => (
          <LogoShape key={d} d={d} color={letters} />
        ))}
        <LogoShape d={WARDROBE_PATH} color={accent} />
      </g>
    </svg>
  );
}
