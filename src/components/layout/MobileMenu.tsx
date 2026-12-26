"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MAIN_NAV } from "@/constants";
import { cn } from "@/lib/utils";

/** The menu for phones: a button that drops the main links down under the header. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const bar =
    "absolute left-3 h-0.5 w-5 bg-current transition-transform duration-200 motion-reduce:transition-none";
  return (
    <div className="landing-nav md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="relative -mr-3 block size-11"
      >
        <span className={cn(bar, "top-[17px]", open && "translate-y-1 rotate-45")} />
        <span className={cn(bar, "top-[25px]", open && "-translate-y-1 -rotate-45")} />
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main navigation"
        hidden={!open}
        className="border-line bg-background absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b px-4 pb-4 shadow-lg sm:px-6"
      >
        <ul>
          {MAIN_NAV.map((item) => (
            <li key={item.href} className="border-line border-t first:border-t-0">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="hover:text-accent flex min-h-13 items-center text-lg"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
