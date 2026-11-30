import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { getProductBySlug } from "@/services/products";
import { formatPrice } from "@/lib/format";

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">{product.name}</h1>
      <p className="mt-2 text-lg">{formatPrice(product.price, product.currency)}</p>
      <p className="text-muted mt-4">{product.description}</p>
    </Container>
  );
}
