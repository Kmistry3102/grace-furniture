import type { SVGProps } from "react";
import { LogoShape, getLogoPalette } from "./Logo";
import { MARK_DRAWER_PATH, MARK_PATHS, MARK_VIEWBOX } from "./logo-paths";

export type MarkTone = "primary" | "reverse";

export interface MarkProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  tone?: MarkTone;
}

/** The "g" icon with its drawer, for the footer, loading state and tight corners. */
export function Mark({ tone = "primary", ...props }: MarkProps) {
  const { letters, accent } = getLogoPalette(tone);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={MARK_VIEWBOX}
      role="img"
      aria-label="Grace Furniture"
      {...props}
    >
      {MARK_PATHS.map((d) => (
        <LogoShape key={d} d={d} color={letters} />
      ))}
      <LogoShape d={MARK_DRAWER_PATH} color={accent} />
    </svg>
  );
}
