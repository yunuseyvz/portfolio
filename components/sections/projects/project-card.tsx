import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../../data/projects";

interface ProjectCardProps {
  project: Project;
  eager?: boolean;
}

export function ProjectCard({ project, eager }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-video overflow-hidden rounded-md bg-secondary/40">
        <Image
          src={project.image}
          alt=""
          fill
          loading={eager ? "eager" : "lazy"}
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, 300px"
        />
      </div>
      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <h3 className="text-base font-medium leading-snug text-foreground underline-offset-4 group-hover:underline">
          {project.title}
        </h3>
        <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
          {project.year}
        </span>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
    </Link>
  );
}
