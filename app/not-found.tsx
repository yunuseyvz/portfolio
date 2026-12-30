import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent";

export default function NotFound() {
  return (
    <main className="pb-8 pt-8 sm:pt-14">
      <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        This address doesn&apos;t exist, or the page has moved.
      </p>
      <div className="mt-4 flex gap-x-6">
        <Link href="/projects" className={linkClass}>
          All projects
        </Link>
        <Link href="/" className={linkClass}>
          Home
        </Link>
      </div>
    </main>
  );
}
