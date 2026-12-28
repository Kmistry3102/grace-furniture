import { ROUTES } from "./routes";

export interface NavItem {
  label: string;
  href: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "Products", href: ROUTES.products },
  { label: "Categories", href: ROUTES.categories },
  { label: "About", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];
