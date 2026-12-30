"use client";

import { useId, useState } from "react";
import { Reveal } from "./reveal";
import { ResumeRow, type ResumeRowProps } from "./resume-row";

interface ResumeListProps {
  items: ResumeRowProps[];
  /** Rows shown before "Show more". Shows all by default. */
  initialCount?: number;
}

export function ResumeList({ items, initialCount = items.length }: ResumeListProps) {
  const [open, setOpen] = useState(false);
  const moreId = useId();
  const extra = items.slice(initialCount);

  const rows = (list: ResumeRowProps[]) =>
    list.map((item) => (
      <li key={item.title + item.subtitle} className="group/item">
        <ResumeRow {...item} />
      </li>
    ));

  return (
    <div>
      <ul>{rows(items.slice(0, initialCount))}</ul>
      {extra.length > 0 && (
        <>
          <Reveal id={moreId} open={open}>
            <ul className="border-t border-border pt-5">{rows(extra)}</ul>
          </Reveal>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={moreId}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex min-h-11 cursor-pointer items-center text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
          >
            {open ? "Show fewer" : `Show ${extra.length} more`}
          </button>
        </>
      )}
    </div>
  );
}
