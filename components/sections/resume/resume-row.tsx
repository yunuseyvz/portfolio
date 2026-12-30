"use client";

import { useId, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";
import { ScrollLine } from "./scroll-line";

export interface ResumeRowProps {
  title: string;
  subtitle: string;
  href: string;
  logoUrl: string;
  period: string;
  description?: string;
  thesis?: string;
}

/** With a description, the row opens on click. Without one, its title links to `href`. */
export function ResumeRow({
  title,
  subtitle,
  href,
  logoUrl,
  period,
  description,
  thesis,
}: ResumeRowProps) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const isExternal = !href.startsWith("/");
  const toggle = () => setOpen((prev) => !prev);

  return (
    <div className="border-b border-border py-5 group-first/item:pt-0 group-last/item:border-0">
      {/* The button in the title handles the keyboard; this makes the whole row clickable. */}
      <div
        onClick={description ? toggle : undefined}
        className={`group flex items-center gap-4 ${description ? "cursor-pointer" : ""}`}
      >
        <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-1">
          <Image
            src={logoUrl}
            alt=""
            width={36}
            height={36}
            className="size-full object-contain"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-base font-medium text-foreground">
              {description ? (
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={detailsId}
                  className="-my-2.5 cursor-pointer py-2.5 text-left transition-colors group-hover:text-accent"
                >
                  {title}
                  <ChevronDown
                    className={`ml-1.5 inline size-4 text-muted-foreground transition-transform duration-300 motion-reduce:transition-none ${
                      open ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
              ) : (
                <Link
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="-my-2.5 inline-block py-2.5 transition-colors hover:text-accent"
                >
                  {title}
                </Link>
              )}
            </h3>
            <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
              {period}
            </span>
          </div>
          <ScrollLine text={subtitle} active={open} />
        </div>
      </div>

      {description && (
        <Reveal id={detailsId} open={open}>
          <div className="pb-1 pl-[3.25rem] pt-2">
            <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            {thesis && (
              <Link
                href={thesis}
                prefetch={false}
                target="_blank"
                rel="noopener noreferrer"
                className="-mb-3 inline-flex min-h-11 items-center gap-1 text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
              >
                Read thesis
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            )}
          </div>
        </Reveal>
      )}
    </div>
  );
}
