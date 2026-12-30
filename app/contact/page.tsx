import { DATA } from "../../data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Yunus Emre Yavuz: email, GitHub and LinkedIn.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const { email, social } = DATA.contact;

  const channels = [
    {
      label: "Email",
      value: email,
      href: `mailto:${email}`,
    },
    ...Object.values(social).map((s) => ({
      label: s.name,
      value: s.url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: s.url,
    })),
  ];

  return (
    <main className="flex flex-col space-y-10 pb-8 pt-8 sm:pt-14">
      <section id="contact" className="space-y-10">
        <div>
          <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
            Contact
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
            Feel free to reach out. I am always happy to talk about design,
            software, or potential collaborations.
          </p>
        </div>

        <div>
          {channels.map((channel) => (
            <Link
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border py-4 first:border-t"
            >
              <span className="text-base text-muted-foreground">
                {channel.label}
              </span>
              <span className="inline-flex items-center gap-1.5 text-base text-foreground transition-colors group-hover:text-accent">
                {channel.value}
                {!channel.href.startsWith("mailto:") && (
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-colors group-hover:text-accent"
                    aria-hidden
                  />
                )}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
