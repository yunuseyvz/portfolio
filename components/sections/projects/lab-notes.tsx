import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "../../section-heading";
import type { LabExperiment } from "../../../data/experiments";

export function LabNotesSection({ experiments }: { experiments: LabExperiment[] }) {
  if (experiments.length === 0) return null;

  return (
    <section id="homelab">
      <SectionHeading title="AI, agents, homelab & more" />
      <ul className="divide-y divide-border">
        {experiments.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-white p-1.5">
              <Image src={item.logo} alt="" width={24} height={24} unoptimized className="size-full" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-medium text-foreground">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-2.5 inline-block py-2.5 transition-colors hover:text-accent"
                  >
                    {item.title}
                    <ArrowUpRight className="ml-1 inline size-4 text-muted-foreground" aria-hidden />
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
