import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">Contact</h1>
    </Container>
  );
}
