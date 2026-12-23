import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { portfolio } from "@/data/portfolio";

export function generateStaticParams() {
  return portfolio.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find((p) => p.id === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — ${project.subtitle} | ${portfolio.personal.name}`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolio.projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-screen bg-[#0a0a0a] pt-28 pb-24 text-[#f5f3ee]"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#9a958a] uppercase transition-colors hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Featured Projects
          </Link>

          <header className="mt-10 border-b border-[#d4af37]/15 pb-12">
            <p className="font-mono text-xs tracking-[0.24em] text-[#d4af37] uppercase">
              Case Study · {project.subtitle}
            </p>
            <h1 className="mt-4 font-serif text-5xl font-medium tracking-tight text-[#f5f3ee] sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#9a958a]">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#d4af37] px-6 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
              >
                Live Project
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/40 px-6 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#f5f3ee] uppercase transition-colors hover:border-[#f2d06b] hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  View GitHub
                </a>
              ) : null}
            </div>
          </header>

          {/* Visual Preview Area */}
          <section className="my-12 flex flex-col items-center justify-center overflow-hidden rounded-sm border border-[#d4af37]/15 bg-[#111111] p-10 text-center sm:p-16">
            {project.screenshot ? (
              <div className="mb-6 overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#0a0a0a] p-2 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                <img
                  src={project.screenshot}
                  alt={`${project.title} logo`}
                  className="h-28 w-28 rounded-xl object-cover sm:h-32 sm:w-32"
                />
              </div>
            ) : null}
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#d4af37] uppercase">
              {project.subtitle}
            </p>
            <p className="mt-3 font-serif text-3xl text-[#f5f3ee]/90 sm:text-4xl">
              {project.title}
            </p>
          </section>

          {/* Problem & Solution */}
          <section className="grid gap-8 border-b border-[#d4af37]/15 pb-12 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs tracking-[0.22em] text-[#d4af37] uppercase">
                01 / Problem
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9a958a]">
                {project.problem}
              </p>
            </div>
            <div>
              <h2 className="font-mono text-xs tracking-[0.22em] text-[#d4af37] uppercase">
                02 / Solution
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9a958a]">
                {project.solution}
              </p>
            </div>
          </section>

          {/* Key Features */}
          <section className="border-b border-[#d4af37]/15 py-12">
            <h2 className="font-mono text-xs tracking-[0.22em] text-[#d4af37] uppercase">
              03 / Key Features
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-sm border border-[#d4af37]/12 bg-[#111111] px-4 py-3 text-sm text-[#f5f3ee]/85"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Technologies */}
          <section className="pt-12">
            <h2 className="font-mono text-xs tracking-[0.22em] text-[#d4af37] uppercase">
              04 / Technologies Used
            </h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-[#d4af37]/25 bg-[#161616] px-3.5 py-2 font-mono text-xs tracking-wide text-[#f5f3ee]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
