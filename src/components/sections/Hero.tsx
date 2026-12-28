import { Container } from "@/components/ui";
import { ROUTES } from "@/constants";
import { showEstimate } from "@/config/estimate";
import { siteConfig } from "@/config/site";
import { HeroKitchen } from "./HeroKitchen";

const buttonClass =
  "landing-button inline-flex min-h-12 items-center justify-center border border-ivory max-[480px]:flex-auto px-6 py-3 text-center text-[13px] tracking-[0.16em] uppercase transition-colors";

/**
 * The kitchen stands on the page itself: beside the text on wide screens, below it on
 * upright ones. The `landing-*` classes animate each part in after the intro.
 */
export function Hero() {
  return (
    <div className="hero">
      <Container>
        <div className="hero-text">
          <h1 className="landing-text">
            Modular kitchens, wardrobes and custom furniture
          </h1>
          <p className="landing-text mt-4 text-lg lg:mt-6 lg:text-xl">
            {siteConfig.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-9">
            <a
              href={showEstimate ? ROUTES.estimate : ROUTES.contact}
              className={`${buttonClass} bg-ivory text-forest-deep hover:bg-sand hover:border-sand`}
            >
              {showEstimate ? "Get a quick estimate" : "Get a quote"}
            </a>
            <a
              href={ROUTES.products}
              className={`${buttonClass} hover:bg-ivory hover:text-forest-deep`}
            >
              Browse the collection
            </a>
          </div>
        </div>
      </Container>
      <HeroKitchen />
    </div>
  );
}
