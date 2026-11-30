export const siteConfig = {
  name: "Grace Furniture",
  description: "Handcrafted furniture for modern living.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    instagram: "#",
    facebook: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;
