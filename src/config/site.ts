/** Vercel fills in its own address, so the site works there before a domain is set. */
const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const siteConfig = {
  name: "Grace Furniture",
  description: "Handcrafted furniture for modern living.",
  url: siteUrl,
  /** Shown in the Contact section; anything left empty is not shown. */
  contact: {
    phone: "",
    whatsapp: "", // with country code, e.g. +91 ...
    email: "",
    address: "",
  },
  links: {
    instagram: "#",
    facebook: "#",
  },
};

export type SiteConfig = typeof siteConfig;
