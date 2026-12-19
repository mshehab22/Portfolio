import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/data/projects";

interface ProjectSectionProps {
  id: string;
  title: string;
  intro?: string;
  projects: Project[];
  /** Projects listed as one line each under the cards. */
  briefProjects?: Project[];
  briefTitle?: string;
  /** A closing line, such as games in development. */
  note?: string;
}

export function ProjectSection({
  id,
  title,
  intro,
  projects,
  briefProjects = [],
  briefTitle = "Earlier prototypes",
  note,
}: ProjectSectionProps) {
  if (projects.length === 0 && briefProjects.length === 0) return null;

  return (
    <section id={id} className="py-12 md:py-16 scroll-mt-20" data-testid={`section-${id}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" data-testid={`text-section-title-${id}`}>
        {title}
      </h2>
      {intro && <p className="text-muted-foreground max-w-2xl mb-6">{intro}</p>}
      <div className="h-px bg-border mb-8" />

      <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {briefProjects.length > 0 && (
        <div className="mt-10" data-testid={`list-brief-${id}`}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-4">
            {briefTitle}
          </h3>
          <ul className="divide-y divide-border border-y border-border">
            {briefProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex items-start justify-between gap-4 py-4"
                  data-testid={`link-brief-${project.slug}`}
                >
                  <span>
                    <span className="font-medium text-foreground group-hover:underline">{project.title}</span>
                    <span className="text-muted-foreground">: {project.oneLiner ?? project.shortPurpose}</span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {note && (
        <p className="mt-8 text-muted-foreground" data-testid={`text-note-${id}`}>
          {note}
        </p>
      )}
    </section>
  );
}
