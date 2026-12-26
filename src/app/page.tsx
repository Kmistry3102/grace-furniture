import { About, Categories, Contact, Hero, Products } from "@/components/sections";

/** The whole site. The menu links to these section ids (see src/constants/routes.ts). */
export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="products">
        <Products />
      </section>
      <section id="categories">
        <Categories />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  );
}
