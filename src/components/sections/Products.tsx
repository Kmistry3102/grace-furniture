import { ProductCard } from "@/components/products";
import { Container } from "@/components/ui";
import { getProducts } from "@/services/products";
import { sectionTitle } from "./styles";

export async function Products() {
  const products = await getProducts();

  return (
    <Container className="py-16 sm:py-20 lg:py-24">
      <h2 className={sectionTitle}>Products</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:mt-12 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Container>
  );
}
