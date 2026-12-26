import Link from "next/link";
import { Container } from "@/components/ui";
import { ROUTES } from "@/constants";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="flex flex-col items-center gap-8 text-center">
        <p className="text-muted max-w-xl text-lg">{siteConfig.description}</p>
        <Link
          href={ROUTES.products}
          className="bg-accent text-accent-foreground inline-flex h-12 items-center px-8 text-[13px] tracking-[0.2em] uppercase transition-opacity hover:opacity-90"
        >
          Browse the collection
        </Link>
      </Container>
    </section>
  );
}
