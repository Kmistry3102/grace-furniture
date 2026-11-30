import type { SVGProps } from "react";
import { EmblemShapes, getLogoPalette } from "./Logo";
import { EMBLEM_VIEWBOX } from "./logo-paths";

export type MarkTone = "primary" | "reverse";

export interface MarkProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  tone?: MarkTone;
}

/** The emblem on its own (G, walnut plank and serif crossbar), for favicons, bullets and tight corners. */
export function Mark({ tone = "primary", ...props }: MarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={EMBLEM_VIEWBOX}
      role="img"
      aria-label="Grace Furniture"
      {...props}
    >
      <EmblemShapes palette={getLogoPalette(tone)} />
    </svg>
  );
}
