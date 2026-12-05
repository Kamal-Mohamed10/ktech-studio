import type { Project } from "@/lib/site";
import { ProjectMock } from "./ProjectMock";

export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const isConcept = project.category === "concepts" || project.category === "products";
  return (
    <article className="surface surface-hover reveal flex flex-col overflow-hidden p-3">
      <ProjectMock kind={project.mock} />
      <div className="flex flex-1 flex-col p-4 pt-5">
        <p
          className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            isConcept
              ? "border border-warning/30 bg-warning/10 text-warning"
              : "border border-sky/30 bg-brand/15 text-sky"
          }`}
        >
          {project.label}
        </p>
        <H className="mt-4 text-xl font-semibold">{project.title}</H>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} highlights`}>
          {project.highlights.map((h) => (
            <li key={h} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-ink-muted">
              {h}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
