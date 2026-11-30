import { ImageResponse } from "next/og";
import { EmblemShapes } from "@/components/brand/Logo";
import { EMBLEM_VIEWBOX } from "@/components/brand/logo-paths";
import { LOGO_HEX, PALETTE } from "@/config/palette";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The emblem on Ivory Cream, rendered to PNG at build time for iOS home screens. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: PALETTE.ivory,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="150" height="150" viewBox={EMBLEM_VIEWBOX}>
        <EmblemShapes palette={LOGO_HEX.primary} />
      </svg>
    </div>,
    size,
  );
}
