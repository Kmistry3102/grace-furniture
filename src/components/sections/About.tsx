import { Container } from "@/components/ui";
import { CabinetStory } from "./CabinetStory";
import { Machines } from "./Machines";

export function About() {
  return (
    <>
      <Container className="py-16 sm:py-20 lg:py-28">
        <h2 className="max-w-4xl text-[clamp(2.25rem,1.3rem+4vw,5rem)] leading-[1.02] tracking-tight">
          Furniture that fits, piece by piece
        </h2>
        <p className="text-muted mt-6 max-w-xl text-lg lg:text-xl">
          We make modular kitchens, wardrobes and custom furniture. Look closely at our
          logo and you will see the same idea: separate pieces, cut to fit together.
        </p>
      </Container>
      <CabinetStory />
      <Machines />
    </>
  );
}
