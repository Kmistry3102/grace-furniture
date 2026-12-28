import {
  About,
  Categories,
  Contact,
  Estimate,
  Hero,
  Products,
} from "@/components/sections";
import { showEstimate } from "@/config/estimate";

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
      {showEstimate && (
        <section id="estimate">
          <Estimate />
        </section>
      )}
      <section id="contact">
        <Contact />
      </section>
    </>
  );
}
