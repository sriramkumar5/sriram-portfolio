"use client";

import { useEffect, useRef } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolio } from "@/data/portfolio";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-skill-group]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-20" />

        <SectionHeader
          index="02"
          label="Technical Arsenal"
          title="Engineering stack built for modern AI & web products."
          description="Practical technologies used across frontend architecture, backend APIs, data infrastructure, and applied AI systems."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.skills.map((group) => (
            <div
              key={group.category}
              data-skill-group
              className="group rounded-sm border border-[#d4af37]/15 bg-[#111111] p-7 transition-colors duration-400 hover:border-[#f2d06b]/45 sm:p-9"
            >
              <div className="mb-6 flex items-baseline justify-between border-b border-[#d4af37]/12 pb-4">
                <h3 className="font-serif text-2xl font-medium tracking-tight text-[#f5f3ee]">
                  {group.category}
                </h3>
                <span className="font-mono text-xs tracking-[0.22em] text-[#d4af37]">
                  {group.index}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-sm border border-[#d4af37]/18 bg-[#161616] px-3.5 py-2 font-mono text-xs tracking-wide text-[#f5f3ee]/85 transition-all duration-300 hover:border-[#f2d06b]/60 hover:text-[#f2d06b]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
