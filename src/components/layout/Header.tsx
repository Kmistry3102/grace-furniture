import { Container } from "@/components/ui";
import { Logo } from "@/components/brand";
import { MAIN_NAV, ROUTES } from "@/constants";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="border-line bg-background sticky top-0 z-40 border-b">
      <Container className="flex min-h-16 items-center justify-between gap-x-6 md:min-h-20">
        <a
          href={ROUTES.home}
          aria-label={`${siteConfig.name} home`}
          className="block shrink-0 py-1.5"
        >
          <Logo data-intro-logo className="h-8 w-auto" />
        </a>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-x-7 text-[12px] tracking-[0.18em] uppercase">
            {MAIN_NAV.map((item) => (
              <li key={item.href} className="landing-nav">
                <a
                  href={item.href}
                  className="hover:text-accent flex min-h-11 items-center transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
