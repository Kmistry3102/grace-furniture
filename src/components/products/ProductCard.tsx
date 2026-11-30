import Link from "next/link";
import type { Product } from "@/types";
import { ROUTES } from "@/constants";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={ROUTES.product(product.slug)}
      className="group border-line bg-surface hover:border-sage block border p-4 transition-colors"
    >
      <div className="bg-sand dark:bg-walnut aspect-square w-full" />
      <h3 className="group-hover:text-accent mt-4 font-serif text-xl">{product.name}</h3>
      <p className="text-muted text-sm">{formatPrice(product.price, product.currency)}</p>
    </Link>
  );
}
