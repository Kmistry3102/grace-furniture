import Link from "next/link";
import { Container } from "@/components/ui";
import { Logo } from "@/components/brand";
import { MAIN_NAV } from "@/constants";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="border-line bg-background border-b">
      <Container className="flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="block shrink-0">
          <Logo className="h-8 w-auto" />
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-1 text-[12px] tracking-[0.18em] uppercase">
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
