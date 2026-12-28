import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Header, Footer } from "@/components/layout";
import { SplashScreen } from "@/components/brand";
import { siteConfig } from "@/config/site";
import { PALETTE } from "@/config/palette";
import "./globals.css";

/** The one typeface for the whole site. `opsz` lets large headings use its display cut. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

/** Light colours only (no dark mode), with the mobile browser bar tinted Forest Green. */
export const viewport: Viewport = {
  themeColor: PALETTE.forest,
  colorScheme: "only light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SplashScreen />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
