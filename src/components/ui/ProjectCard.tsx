import { ArrowUpRight, Code2, Layers } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-[#d4af37]/15 bg-[#111111] p-6 transition-colors duration-500 hover:border-[#f2d06b]/45 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#d4af37]/12 pb-4">
        <span className="font-mono text-xs tracking-[0.22em] text-[#d4af37]">
          PROJECT {formattedIndex}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#9a958a] uppercase">
          {project.subtitle}
        </span>
      </div>

      <h3 className="font-serif text-2xl font-medium tracking-tight text-[#f5f3ee] sm:text-3xl">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[#9a958a] sm:text-base">
        {project.description}
      </p>

      <div className="mt-6 grid gap-4 border-t border-[#d4af37]/10 pt-6 sm:grid-cols-2">
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase">
            Problem
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#9a958a]">
            {project.problem}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase">
            Solution
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[#9a958a]">
            {project.solution}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase">
          Key Features
        </h4>
        <ul className="mt-3 grid gap-2 text-sm text-[#f5f3ee]/85 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#d4af37]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-sm border border-[#d4af37]/20 bg-[#161616] px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#f5f3ee]/80"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#d4af37]/12 pt-5">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#f2d06b] uppercase transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
        >
          Live Demo
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#f5f3ee]/80 uppercase transition-colors hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.1em] text-[#6e6a61] uppercase">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Source Private / TBD
          </span>
        )}

        {project.detailsSlug ? (
          <a
            href={project.detailsSlug}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#9a958a] uppercase transition-colors hover:text-[#f5f3ee] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Details
          </a>
        ) : null}
      </div>
    </article>
  );
}
