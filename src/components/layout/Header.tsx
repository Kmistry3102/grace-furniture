import Link from "next/link";
import { Container } from "@/components/ui";
import { Logo } from "@/components/brand";
import { MAIN_NAV } from "@/constants";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="border-line bg-background border-b">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="block shrink-0">
          <Logo layout="horizontal" tone="primary" className="h-12 w-auto dark:hidden" />
          <Logo
            layout="horizontal"
            tone="reverse"
            className="hidden h-12 w-auto dark:block"
          />
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-7 text-[13px] tracking-[0.18em] uppercase">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
