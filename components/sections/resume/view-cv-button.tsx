"use client";

import { useState, type MouseEvent } from "react";
import { FileText, LoaderCircle } from "lucide-react";
import { DATA } from "../../../data/resume";

type Status = "idle" | "compiling" | "ready" | "error";

const LABELS: Record<Status, string> = {
  idle: "View CV",
  compiling: "Compiling CV…",
  ready: "Open CV",
  error: "Try again",
};

/**
 * The server compiles the CV from LaTeX on the first request, which takes a few
 * seconds. The button waits for that and opens the tab once the PDF is there.
 */
export function ViewCVButton() {
  const [status, setStatus] = useState<Status>("idle");
  const compiling = status === "compiling";

  const handleClick = async (event: MouseEvent<HTMLAnchorElement>) => {
    // Ready, or opened with a modifier key: a normal link.
    if (status === "ready" || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (compiling) return;

    setStatus("compiling");
    try {
      const response = await fetch("/cv");
      if (!response.ok) throw new Error(`CV request failed: ${response.status}`);
      await response.blob();
      // Browsers may block a tab that opens too long after the click. Then the
      // button stays as a link to the finished PDF.
      setStatus(window.open("/cv", "_blank") ? "idle" : "ready");
    } catch (error) {
      console.error("Error loading CV:", error);
      setStatus("error");
    }
  };

  const Icon = compiling ? LoaderCircle : FileText;

  return (
    <div className="text-center">
      <a
        href="/cv"
        target="_blank"
        rel="noopener"
        onClick={handleClick}
        aria-disabled={compiling}
        className="inline-flex min-h-11 min-w-44 items-center justify-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/85 aria-disabled:cursor-progress aria-disabled:bg-foreground/70"
      >
        <Icon className={compiling ? "size-4 animate-spin" : "size-4"} aria-hidden />
        {LABELS[status]}
      </a>
      <p role="status" className="text-sm text-muted-foreground">
        {compiling && <span className="sr-only">Compiling the CV</span>}
        {status === "ready" && <span className="mt-3 block">The PDF is ready.</span>}
        {status === "error" && (
          <span className="mt-3 block">
            The CV didn&apos;t load.{" "}
            <a
              href={`mailto:${DATA.contact.email}?subject=CV`}
              className="text-foreground underline underline-offset-4 hover:text-accent"
            >
              Email me
            </a>{" "}
            and I&apos;ll send it to you.
          </span>
        )}
      </p>
    </div>
  );
}
