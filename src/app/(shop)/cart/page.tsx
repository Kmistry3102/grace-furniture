import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">Your cart</h1>
      <p className="text-muted mt-2">Your cart is empty.</p>
    </Container>
  );
}
