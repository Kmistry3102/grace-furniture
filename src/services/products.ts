import { products } from "@/data/products";
import type { Product } from "@/types";

/** Replace these with real API / DB calls later. */
export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}
