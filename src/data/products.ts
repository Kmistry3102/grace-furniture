import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Oak Lounge Chair",
    slug: "oak-lounge-chair",
    description: "Solid oak frame with linen upholstery.",
    price: 18500,
    currency: "INR",
    images: ["/images/products/placeholder.svg"],
    categoryId: "1",
    inStock: true,
    createdAt: "2026-01-01T00:00:00.000Z",
  },
];
