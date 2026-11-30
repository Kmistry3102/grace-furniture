import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { ProductCard } from "@/components/products";
import { getProducts } from "@/services/products";

export const metadata: Metadata = { title: "Products" };

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">Products</h1>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Container>
  );
}
