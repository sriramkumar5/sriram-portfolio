"use client";

import { useEffect, useRef } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolio } from "@/data/portfolio";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-exp-item]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 76%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-20" />

        <SectionHeader
          index="04"
          label="Professional Journey"
          title="Work Experience"
          description="Verified full-time software engineering experience building full-stack and AI-assisted systems."
        />

        <div className="relative border-l border-[#d4af37]/30 pl-8 sm:pl-12">
          {portfolio.experience.map((item) => (
            <article
              key={item.id}
              data-exp-item
              className="relative rounded-sm border border-[#d4af37]/15 bg-[#111111] p-7 transition-colors duration-400 hover:border-[#f2d06b]/45 sm:p-10"
            >
              {/* Gold timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-9 -left-[calc(2rem+5px)] h-2.5 w-2.5 rounded-full border border-[#f2d06b] bg-[#d4af37] shadow-[0_0_12px_rgba(212,175,55,0.5)] sm:-left-[calc(3rem+5px)]"
              />

              <div className="flex flex-col justify-between gap-4 border-b border-[#d4af37]/12 pb-6 md:flex-row md:items-end">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#d4af37] uppercase">
                    {item.employmentType}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#f5f3ee] sm:text-3xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-base text-[#9a958a]">{item.company}</p>
                </div>

                <p className="font-mono text-sm tracking-[0.12em] text-[#f2d06b] sm:text-base">
                  {item.period}
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#9a958a] sm:text-base">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#d4af37]"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
