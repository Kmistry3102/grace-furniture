import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { getCategoryBySlug } from "@/services/categories";

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">{category.name}</h1>
    </Container>
  );
}
