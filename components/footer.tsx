import Link from "next/link";
import { DATA } from "../data/resume";

const linkClass =
  "inline-flex min-h-11 items-center px-2 transition-colors hover:text-foreground";

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = Object.values(DATA.contact.social);

  return (
    <footer className="mt-20 flex flex-wrap items-center justify-between gap-x-6 border-t border-border py-6 text-sm text-muted-foreground">
      <span className="whitespace-nowrap">© {year} {DATA.name}</span>
      <div className="-mx-2 flex items-center">
        {socials.map((social) => (
          <Link
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {social.name}
          </Link>
        ))}
        <a href={`mailto:${DATA.contact.email}`} className={linkClass}>
          Email
        </a>
      </div>
    </footer>
  );
}
