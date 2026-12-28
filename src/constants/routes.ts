/**
 * The site is one page: every link is a section of it. The ids are set in src/app/page.tsx.
 * Use plain <a> tags for these: the browser scrolls at once, where next/link would first
 * ask the server for the page again.
 */
export const ROUTES = {
  home: "/#top",
  products: "/#products",
  categories: "/#categories",
  about: "/#about",
  estimate: "/#estimate",
  contact: "/#contact",
} as const;
