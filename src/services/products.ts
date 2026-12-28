import { products } from "@/data/products";
import type { Product } from "@/types";

/** Replace these with real API / DB calls later. */
export async function getProducts(): Promise<Product[]> {
  return products;
}
