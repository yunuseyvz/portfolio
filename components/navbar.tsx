"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DATA } from "../data/resume";
import { cn } from "../lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 py-3 sm:py-5">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-sm font-medium tracking-tight text-foreground transition-colors hover:text-accent"
      >
        {DATA.name}
      </Link>
      <nav aria-label="Main" className="-mx-2 flex items-center">
        {DATA.navbar.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center px-2 text-sm transition-colors",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "border-b py-0.5",
                  active ? "border-accent" : "border-transparent"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
