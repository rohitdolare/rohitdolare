import { ArrowUpRight } from "lucide-react";
import { GridMesh } from "@/components/graphics/GridMesh";
import { ProjectPattern } from "@/components/graphics/ProjectPattern";
import { Reveal } from "@/components/motion/Reveal";
import { codingIntro, projects } from "@/content/projects";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusLabel: Record<Project["status"], string> = {
  active: "Active",
  paused: "Paused",
  shipped: "Shipped",
};

function FeaturedProject({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group relative grid overflow-hidden rounded-2xl border border-line transition duration-300",
        "hover:border-accent/45 md:grid-cols-[1.1fr_1fr]",
      )}
    >
      <div className="relative min-h-[12rem] overflow-hidden border-b border-line md:min-h-[18rem] md:border-r md:border-b-0">
        <ProjectPattern id={project.id} />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-bg/10 md:to-bg/80" />
        <div className="absolute inset-0 scale-100 transition duration-700 group-hover:scale-[1.04]" aria-hidden>
          <div className="absolute -inset-8 opacity-0 blur-2xl transition duration-500 group-hover:opacity-40">
            <div className="h-full w-full bg-[radial-gradient(circle_at_30%_40%,rgba(126,224,255,0.35),transparent_55%)]" />
          </div>
        </div>
        <p className="absolute top-4 left-4 rounded-full border border-accent/30 bg-bg/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent backdrop-blur-sm">
          Featured
        </p>
      </div>

      <div className="flex flex-col justify-center p-5 sm:p-7 md:p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
          {statusLabel[project.status]}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="display text-2xl font-semibold text-fg transition group-hover:text-accent sm:text-3xl">
            {project.title}
          </h3>
          <ArrowUpRight
            size={20}
            className="mt-1 shrink-0 text-fg-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
          {project.summary}
        </p>
        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="text-sm text-fg-muted/90">
                · {h}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-fg transition group-hover:border-accent/25"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-line transition duration-300",
        "hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]",
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,50%)_0%,rgba(126,224,255,0.08),transparent_55%)]" />
      </div>

      <div className="relative h-28 overflow-hidden border-b border-line sm:h-32">
        <div className="absolute inset-0 transition duration-700 group-hover:scale-[1.06]">
          <ProjectPattern id={project.id} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 to-transparent" />
        <p className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
          {statusLabel[project.status]}
          {project.year ? ` · ${project.year}` : ""}
        </p>
      </div>

      <div className="relative flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="display text-xl font-semibold text-fg transition group-hover:text-accent sm:text-2xl">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-fg-muted transition group-hover:text-accent"
          />
        </div>

        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-fg-muted">
          {project.summary}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((h) => (
              <li key={h} className="text-sm text-fg-muted/90">
                · {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-2.5 py-1 text-xs text-fg"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  const featured =
    projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured?.id);

  return (
    <section id="projects" className="relative scroll-mt-24 overflow-hidden">
      <div className="section-shell relative z-10">
      <Reveal>
        <p className="section-label">{codingIntro.headline}</p>
        <h2 className="display mt-3 max-w-2xl text-[1.75rem] font-semibold leading-tight text-fg sm:text-3xl md:text-4xl">
          Selected builds.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-fg-muted sm:text-base">
          {codingIntro.body}
        </p>
      </Reveal>

      {featured && (
        <Reveal delay={0.06} className="relative mt-10 sm:mt-12">
          <GridMesh variant="circuit" className="rounded-2xl opacity-90" />
          <div className="relative z-[1]">
            <FeaturedProject project={featured} />
          </div>
        </Reveal>
      )}

      {rest.length > 0 && (
        <div className="mt-5 grid gap-5 sm:mt-6 sm:grid-cols-2 sm:gap-6">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={0.06 * (i + 1)}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}
      </div>
    </section>
  );
}
