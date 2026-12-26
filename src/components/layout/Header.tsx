import Link from "next/link";
import { Container } from "@/components/ui";
import { Logo } from "@/components/brand";
import { MAIN_NAV } from "@/constants";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="border-line bg-background relative z-40 border-b">
      <Container className="flex min-h-16 items-center justify-between gap-x-6 md:min-h-20">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="block shrink-0 py-1.5"
        >
          <Logo data-intro-logo className="h-8 w-auto" />
        </Link>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-x-7 text-[12px] tracking-[0.18em] uppercase">
            {MAIN_NAV.map((item) => (
              <li key={item.href} className="landing-nav">
                <Link
                  href={item.href}
                  className="hover:text-accent flex min-h-11 items-center transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
