import { Container } from "@/components/ui";
import { getCategories } from "@/services/categories";
import { sectionTitle } from "./styles";

export async function Categories() {
  const categories = await getCategories();

  return (
    <div className="bg-surface">
      <Container className="py-16 sm:py-20 lg:py-24">
        <h2 className={sectionTitle}>Categories</h2>
        <ul className="border-line mt-8 border-t sm:columns-2 sm:gap-8 sm:border-t-0 lg:mt-12">
          {categories.map(({ id, name }) => (
            <li
              key={id}
              className="border-sand break-inside-avoid border-b py-5 text-xl sm:text-2xl"
            >
              {name}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
