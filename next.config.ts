import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Lets phones on the same Wi-Fi open the dev server. Has no effect in production.
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  // The site is a single page; earlier addresses open their section of it.
  redirects: () => [
    ...["about", "contact", "products", "categories"].map((name) => ({
      source: `/${name}/:path*`,
      destination: `/#${name}`,
      permanent: false,
    })),
    { source: "/cart", destination: "/", permanent: false },
  ],
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
