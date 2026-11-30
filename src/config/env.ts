/**
 * Central place to read environment variables.
 * Add validation (e.g. zod) here as the project grows.
 */
export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
  isProd: process.env.NODE_ENV === "production",
} as const;
