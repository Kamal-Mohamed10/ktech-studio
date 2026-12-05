import Link from "next/link";
import type { Project } from "@/lib/site";
import { ProjectMock, ScreenshotMock } from "./ProjectMock";
import { ButtonLink } from "./ui";

export function ProjectCard({
  project,
  index,
  headingLevel = "h3",
  large = false,
}: {
  project: Project;
  index?: number;
  headingLevel?: "h2" | "h3";
  large?: boolean;
}) {
  const H = headingLevel;
  return (
    <article className="group reveal flex flex-col">
      <div
        className={`relative flex items-center overflow-hidden rounded-[var(--radius-card)] border border-line bg-[radial-gradient(120%_90%_at_50%_0%,#262626_0%,#111_55%,#0a0a0a_100%)] pb-12 transition-colors duration-500 group-hover:border-paper/30 pt-16 ${
          large ? "min-h-[22rem] sm:min-h-[30rem]" : "min-h-[19rem] sm:min-h-[30rem]"
        }`}
      >
        <div
          className={`w-full transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.015] ${
            large && !project.screenshot ? "[&>div]:max-w-[44rem]" : ""
          }`}
        >
          {project.screenshot ? (
            <ScreenshotMock shot={project.screenshot} large={large} />
          ) : (
            <ProjectMock kind={project.mock} />
          )}
        </div>
        <p className="glass-dark label absolute left-4 top-4 rounded-full px-3 py-1.5 text-paper/80">
          {project.label}
        </p>
        {project.demo && (
          // Whole preview is clickable; the visible button below is the accessible link.
          <Link href={project.demo} className="absolute inset-0" tabIndex={-1} aria-hidden="true" />
        )}
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
        {index !== undefined && <span className="label pt-2 text-faint">(0{index + 1})</span>}
        <div>
          <H className="text-2xl tracking-[-0.03em] sm:text-3xl">{project.title}</H>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} highlights`}>
            {project.highlights.map((h) => (
              <li key={h} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                {h}
              </li>
            ))}
          </ul>
          {project.demo && (
            <ButtonLink href={project.demo} variant="secondary" className="mt-6">
              View live demo<span className="sr-only">: {project.title}</span>
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
}
