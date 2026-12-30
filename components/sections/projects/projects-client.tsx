"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { SectionHeading } from "../../section-heading";
import { LabNotesSection } from "./lab-notes";
import { ProjectCard } from "./project-card";
import type { LabExperiment } from "../../../data/experiments";
import { getDiscipline, type Project } from "../../../data/projects";

interface ProjectsClientComponentProps {
  initialProjects: Project[];
  initialExperiments: LabExperiment[];
}

type Group = "client" | ReturnType<typeof getDiscipline>;

const GROUPS: { id: Group; label: string }[] = [
  { id: "client", label: "Freelance clients" },
  { id: "engineering", label: "Software projects" },
  { id: "design", label: "Design & research" },
];

/** Projects shown per group before "Show more". */
const INITIAL_COUNT = 2;

const groupOf = (project: Project): Group =>
  project.client ? "client" : getDiscipline(project.subcategory);

const matches = (term: string, ...texts: (string | undefined)[]) =>
  texts.some((text) => text?.toLowerCase().includes(term));

export default function ProjectsClientComponent({
  initialProjects,
  initialExperiments,
}: ProjectsClientComponentProps) {
  const [filterText, setFilterText] = useState("");
  const [expanded, setExpanded] = useState<Partial<Record<Group, boolean>>>({});

  const term = filterText.trim().toLowerCase();
  const isSearching = term !== "";

  const projects = useMemo(
    () =>
      initialProjects
        .filter((p) => matches(term, p.title, p.summary, p.description, ...p.tags))
        .sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
    [initialProjects, term]
  );

  const experiments = useMemo(
    () =>
      initialExperiments.filter((e) =>
        matches(term, "homelab experiments ai agents", e.title, e.description, ...e.tags)
      ),
    [initialExperiments, term]
  );

  const resultCount = projects.length + experiments.length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-14">
        <search>
          <label htmlFor="project-search" className="sr-only">
            Search projects and experiments
          </label>
          <div className="relative border-b border-muted-foreground transition-colors focus-within:border-foreground">
            <Search
              className="pointer-events-none absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              id="project-search"
              type="text"
              autoComplete="off"
              placeholder="Search projects and experiments"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="h-12 w-full bg-transparent pl-7 pr-11 text-base text-foreground placeholder:text-muted-foreground"
            />
            {filterText && (
              <button
                type="button"
                onClick={() => setFilterText("")}
                className="absolute right-0 top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" aria-hidden />
              </button>
            )}
          </div>
          <p role="status" className="sr-only">
            {isSearching && `${resultCount} ${resultCount === 1 ? "result" : "results"}`}
          </p>
        </search>

        {isSearching && resultCount === 0 && (
          <div className="text-base text-muted-foreground">
            <p>Nothing here matches “{filterText.trim()}”.</p>
            <button
              type="button"
              onClick={() => setFilterText("")}
              className="inline-flex min-h-11 cursor-pointer items-center text-sm text-foreground underline decoration-border underline-offset-4 hover:text-accent"
            >
              Show everything
            </button>
          </div>
        )}

        {GROUPS.map((group, groupIndex) => {
          const items = projects.filter((p) => groupOf(p) === group.id);
          if (items.length === 0) return null;

          const extra = items.slice(INITIAL_COUNT);
          const isOpen = isSearching || Boolean(expanded[group.id]);
          const extraId = `more-${group.id}`;

          return (
            <section key={group.id}>
              <SectionHeading title={group.label} />
              <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
                {items.slice(0, INITIAL_COUNT).map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    eager={groupIndex === 0 && i < 2}
                  />
                ))}
              </div>

              {extra.length > 0 && (
                <>
                  <div id={extraId}>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="-mx-2 overflow-hidden px-2"
                        >
                          <div className="grid grid-cols-1 gap-x-6 gap-y-10 pb-2 pt-10 sm:grid-cols-2">
                            {extra.map((project) => (
                              <ProjectCard key={project.id} project={project} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {!isSearching && (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={extraId}
                      onClick={() => {
                        flushSync(() =>
                          setExpanded((prev) => ({ ...prev, [group.id]: !isOpen }))
                        );
                        // Continue at the first revealed project, not below all of them.
                        if (!isOpen) {
                          document
                            .getElementById(extraId)
                            ?.querySelector("a")
                            ?.focus({ preventScroll: true });
                        }
                      }}
                      className="mt-6 inline-flex min-h-11 cursor-pointer items-center text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                    >
                      {isOpen ? "Show fewer" : `Show ${extra.length} more`}
                    </button>
                  )}
                </>
              )}
            </section>
          );
        })}

        <LabNotesSection experiments={experiments} />

      </div>
    </MotionConfig>
  );
}
