export const ROUTES = {
  home: "/",
  about: "/about",
  contact: "/contact",
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  categories: "/categories",
  category: (slug: string) => `/categories/${slug}`,
  cart: "/cart",
} as const;
