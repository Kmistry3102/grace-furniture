import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import { ROUTES } from "@/constants";
import { siteConfig } from "@/config/site";
import kitchen from "../../../public/images/hero-kitchen.jpg";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center px-7 py-3 text-center text-[13px] tracking-[0.16em] uppercase";

/**
 * Text beside the kitchen on wide or landscape screens, above it on upright ones.
 * The `landing-*` classes animate each part in after the intro (see globals.css).
 */
export function Hero() {
  return (
    <section className="py-10 sm:py-14 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-14 sm:max-lg:landscape:grid-cols-2 sm:max-lg:landscape:gap-8">
        <div>
          <h1 className="landing-text text-[clamp(2rem,1.2rem+3.4vw,4.25rem)] leading-[1.05] tracking-tight sm:max-lg:landscape:text-[clamp(1.6rem,3.6vw,2.6rem)]">
            Modular kitchens, wardrobes and custom furniture
          </h1>
          <p className="landing-text text-muted mt-5 max-w-md text-lg lg:text-xl">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
            <Link
              href={ROUTES.products}
              className={`${buttonClass} landing-button bg-accent text-accent-foreground transition-opacity hover:opacity-90`}
            >
              Browse the collection
            </Link>
            <Link
              href={ROUTES.contact}
              className={`${buttonClass} landing-button border-accent text-accent hover:bg-accent hover:text-accent-foreground border transition-colors`}
            >
              Get a quote
            </Link>
          </div>
        </div>
        <Image
          src={kitchen}
          alt="Modular kitchen with forest green drawers, ivory wall cabinets, open shelves and a tall walnut unit"
          preload
          placeholder="blur"
          sizes="(min-width: 1800px) 830px, (min-width: 1280px) 640px, (min-width: 1024px) 52vw, 100vw"
          className="landing-picture h-auto w-full"
        />
      </Container>
    </section>
  );
}
