"use client";

import { useEffect, useRef } from "react";
import { Award, GraduationCap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolio } from "@/data/portfolio";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-edu-card]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-20" />

        <SectionHeader
          index="05"
          label="Academic Foundation"
          title="Education & Certification"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.education.map((edu, index) => (
            <article
              key={edu.id}
              data-edu-card
              className="group flex flex-col justify-between rounded-sm border border-[#d4af37]/15 bg-[#111111] p-7 transition-colors duration-400 hover:border-[#f2d06b]/45"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#d4af37]">
                    0{index + 1}
                  </span>
                  <GraduationCap
                    className="h-5 w-5 text-[#d4af37]/80"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-serif text-xl font-medium tracking-tight text-[#f5f3ee] sm:text-2xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9a958a]">
                  {edu.institution}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#d4af37]/12 pt-4 font-mono text-[11px] tracking-[0.16em] uppercase">
                <span className="text-[#f2d06b]">
                  {edu.period ?? "Completed"}
                </span>
                {edu.score ? (
                  <span className="text-[#9a958a]">{edu.score}</span>
                ) : null}
              </div>
            </article>
          ))}

          {/* Certification Card */}
          {portfolio.certifications.map((cert) => (
            <article
              key={cert}
              data-edu-card
              className="group flex flex-col justify-between rounded-sm border border-[#d4af37]/15 bg-[#111111] p-7 transition-colors duration-400 hover:border-[#f2d06b]/45"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#d4af37]">
                    03
                  </span>
                  <Award
                    className="h-5 w-5 text-[#d4af37]/80"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-serif text-xl font-medium tracking-tight text-[#f5f3ee] sm:text-2xl">
                  {cert}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9a958a]">
                  Professional training in modern full-stack web engineering.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#d4af37]/12 pt-4 font-mono text-[11px] tracking-[0.16em] uppercase">
                <span className="text-[#f2d06b]">Certified</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
