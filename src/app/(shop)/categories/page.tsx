import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { getCategories } from "@/services/categories";
import { ROUTES } from "@/constants";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">Categories</h1>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {categories.map((c) => (
          <li key={c.id}>
            <Link
              href={ROUTES.category(c.slug)}
              className="border-line hover:bg-surface block rounded-lg border p-6"
            >
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
