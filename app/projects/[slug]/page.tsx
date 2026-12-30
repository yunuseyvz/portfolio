import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, getProjectBySlug, getProjects } from "../../../data/projects";
import { ProjectImages } from "./project-images";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static paths for all projects for better performance
export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

/** Accepts the slug or, for old links, the numeric id. */
function findProject(slug: string) {
  return /^\d+$/.test(slug) ? getProject(Number(slug)) : getProjectBySlug(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return { title: "Page not found", robots: { index: false } };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      images: [project.image],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  return (
    <main className="space-y-10 pb-8 pt-4">
      <Link
        href="/projects"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All projects
      </Link>

      <ProjectImages title={project.title} images={project.images}>
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          {project.year && (
            <p className="mt-3 font-mono text-xs tabular-nums text-muted-foreground">
              {project.active ? `Since ${project.year}` : project.year}
            </p>
          )}

          <p className="whitespace-pre-line mt-6 max-w-[36rem] text-base leading-relaxed text-foreground/85">
            {project.description}
          </p>

          {project.links && project.links.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-6">
              {project.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                >
                  {link.type}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              ))}
            </div>
          )}

          {project.tags.length > 0 && (
            <p className="mt-4 max-w-[36rem] text-sm leading-relaxed text-muted-foreground">
              {project.tags.join(", ")}
            </p>
          )}
        </div>
      </ProjectImages>
    </main>
  );
}
