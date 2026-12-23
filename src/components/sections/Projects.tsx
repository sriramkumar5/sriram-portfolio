"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolio } from "@/data/portfolio";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-project-card]",
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0a0a0a] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-20" />

        <SectionHeader
          index="03"
          label="Featured Projects"
          title="Selected AI & full-stack applications."
          description="Production-focused systems demonstrating end-to-end engineering across React, TypeScript, Python, LLMs, RAG, and on-device speech AI."
        />

        <div className="space-y-12 lg:space-y-16">
          {portfolio.projects.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const isEven = index % 2 === 1;

            return (
              <article
                key={project.id}
                data-project-card
                className="group relative overflow-hidden rounded-sm border border-[#d4af37]/15 bg-[#111111] transition-colors duration-500 hover:border-[#f2d06b]/45"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Visual Preview Panel */}
                  <div
                    className={`relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-[#d4af37]/12 bg-[#0d0d0e] p-8 sm:min-h-[340px] lg:col-span-5 lg:border-b-0 ${
                      isEven
                        ? "lg:order-2 lg:border-l lg:border-[#d4af37]/12"
                        : "lg:border-r lg:border-[#d4af37]/12"
                    }`}
                  >
                    {/* Subtle editorial atmospheric backdrop */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(212,175,55,0.12),transparent_65%)] transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.26em] text-[#d4af37]">
                        {num} / FEATURED
                      </span>
                      <span className="rounded-sm border border-[#d4af37]/25 bg-[#161616]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#9a958a] uppercase">
                        {project.screenshot ? "Official Brand" : "Preview Placeholder"}
                      </span>
                    </div>

                    <div className="relative z-10 my-8 flex flex-col items-start gap-5">
                      {project.screenshot ? (
                        <div className="overflow-hidden rounded-2xl border border-[#d4af37]/25 bg-[#111111] p-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105">
                          <img
                            src={project.screenshot}
                            alt={`${project.title} logo`}
                            className="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28"
                          />
                        </div>
                      ) : null}
                      <div>
                        <p className="font-serif text-4xl font-medium tracking-tight text-[#f5f3ee]/90 sm:text-5xl">
                          {project.title}
                        </p>
                        <p className="mt-2 font-mono text-[11px] tracking-[0.2em] text-[#d4af37] uppercase">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="relative z-10 font-mono text-[10px] tracking-[0.16em] text-[#6e6a61] uppercase">
                      {project.liveUrl.replace("https://", "")}
                    </p>
                  </div>

                  {/* Content Panel */}
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 ${
                      isEven ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] tracking-[0.2em] text-[#d4af37] uppercase">
                          {num} / {project.subtitle}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#f5f3ee] sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-[#9a958a]">
                        {project.description}
                      </p>

                      {/* Problem & Solution */}
                      <div className="mt-6 grid gap-5 border-t border-[#d4af37]/12 pt-6 sm:grid-cols-2">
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

                      {/* Tech Tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-sm border border-[#d4af37]/18 bg-[#161616] px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#f5f3ee]/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#d4af37]/12 pt-6">
                      <Link
                        href={project.detailsSlug}
                        className="group/btn inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/50 bg-[#d4af37]/10 px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#f2d06b] uppercase transition-all duration-300 hover:border-[#f2d06b] hover:bg-[#d4af37]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
                      >
                        <span>View Case Study</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#f5f3ee]/85 uppercase transition-colors hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
                      >
                        <span>Live Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#9a958a] uppercase transition-colors hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
