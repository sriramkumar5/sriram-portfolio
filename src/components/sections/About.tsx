"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";

const FOCUS_PILLARS = [
  "Full-Stack Engineering",
  "LLM & RAG Workflows",
  "On-Device AI",
  "Product Architecture",
] as const;

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-about-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.12,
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
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0a0a0a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-20" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <div
              data-about-reveal
              className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#d4af37] uppercase"
            >
              <span>01</span>
              <span className="h-px w-8 bg-[#d4af37]/50" aria-hidden="true" />
              <span>About Me / The Developer</span>
            </div>

            <h2
              data-about-reveal
              className="font-serif text-3xl font-medium leading-[1.14] tracking-tight text-[#f5f3ee] sm:text-4xl lg:text-[2.75rem]"
            >
              Turning complex ideas into{" "}
              <span className="gold-gradient-text">intelligent</span> digital
              experiences.
            </h2>

            <p
              data-about-reveal
              className="mt-6 font-mono text-xs tracking-[0.18em] text-[#6e6a61] uppercase"
            >
              {portfolio.personal.location}
            </p>
          </div>

          {/* Right Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
            <div className="space-y-5">
              {portfolio.personal.aboutIntro.map((paragraph, idx) => (
                <p
                  key={idx}
                  data-about-reveal
                  className="text-base leading-relaxed text-[#9a958a] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Subtle Floating Tech Focus Labels */}
            <div
              data-about-reveal
              className="mt-10 flex flex-wrap gap-3 border-t border-[#d4af37]/15 pt-8"
            >
              {FOCUS_PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="rounded-sm border border-[#d4af37]/20 bg-[#111111] px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-[#f5f3ee]/85 uppercase transition-colors duration-300 hover:border-[#f2d06b]/50 hover:text-[#f2d06b]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
