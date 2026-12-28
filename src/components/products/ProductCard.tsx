import Image from "next/image";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article>
      <Image
        src={product.image}
        alt={product.name}
        width={1000}
        height={1000}
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="bg-sand aspect-square w-full object-cover"
      />
      <h3 className="mt-4 text-lg leading-snug sm:text-xl">{product.name}</h3>
      <p className="text-muted mt-1 text-sm">{product.description}</p>
    </article>
  );
}
