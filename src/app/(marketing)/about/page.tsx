import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">About us</h1>
    </Container>
  );
}
