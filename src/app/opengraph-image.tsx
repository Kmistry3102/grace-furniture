import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { LOGO_HEX, PALETTE } from "@/config/palette";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.name;

/** Social share card: the stacked logo on Ivory Cream. */
export default function OpenGraphImage() {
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
      <Logo layout="stacked" palette={LOGO_HEX.primary} width={560} height={508} />
    </div>,
    size,
  );
}
