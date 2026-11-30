import { Container } from "@/components/ui";
import { Mark } from "@/components/brand";
import { siteConfig } from "@/config/site";

const FOUNDED_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-line text-muted mt-auto border-t py-10 text-sm">
      <Container className="flex items-center gap-4">
        <Mark className="h-9 w-9 dark:hidden" />
        <Mark tone="reverse" className="hidden h-9 w-9 dark:block" />
        <span>
          &copy; {FOUNDED_YEAR} {siteConfig.name}. All rights reserved.
        </span>
      </Container>
    </footer>
  );
}
