"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, registerGsap, prefersReducedMotion } from "@/lib/gsap";

const HeroCanvas = dynamic(
  () => import("@/components/canvas/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full w-full items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-56 w-56 rounded-full border border-[#d4af37]/20 bg-[radial-gradient(circle,rgba(212,175,55,0.14),transparent_70%)] sm:h-72 sm:w-72" />
      </div>
    ),
  }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-canvas]",
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 1.15 }
      )
        .fromTo(
          "[data-hero-intro]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.85"
        )
        .fromTo(
          "[data-hero-name-1]",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.78 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-name-2]",
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.78 },
          "-=0.58"
        )
        .fromTo(
          "[data-hero-subtitle]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-cta]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.42"
        )
        .fromTo(
          "[data-hero-scroll]",
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.25"
        );

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0a] pt-20"
    >
      {/* Subtle radial obsidian & warm gold atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_72%_48%,rgba(212,175,55,0.09),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left: Editorial Typography */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <div
            data-hero-intro
            className="mb-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.28em] text-[#d4af37] uppercase"
          >
            <span className="h-px w-8 bg-[#d4af37]/60" aria-hidden="true" />
            <span>Hello, I&apos;m</span>
          </div>

          <h1 className="font-serif text-5xl font-medium leading-[0.98] tracking-tight sm:text-6xl md:text-7xl xl:text-[5.5rem]">
            <span data-hero-name-1 className="block text-[#f5f3ee]">
              SRIRAM
            </span>
            <span data-hero-name-2 className="mt-1 block gold-gradient-text">
              KUMAR
            </span>
          </h1>

          <p
            data-hero-subtitle
            className="mt-6 max-w-md text-base font-light leading-relaxed tracking-wide text-[#9a958a] sm:text-lg"
          >
            Building intelligent digital experiences.
          </p>

          <p
            data-hero-subtitle
            className="mt-2 font-mono text-[11px] tracking-[0.2em] text-[#6e6a61] uppercase"
          >
            Full Stack Developer · AI &amp; ML Applications
          </p>

          <div data-hero-cta className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-sm border border-[#d4af37]/60 bg-transparent px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#f2d06b] uppercase transition-all duration-300 hover:border-[#f2d06b] hover:bg-[#d4af37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right: Interactive 3D Metallic Sculpture */}
        <div
          data-hero-canvas
          className="order-1 relative h-[320px] w-full sm:h-[420px] lg:order-2 lg:col-span-6 lg:h-[580px]"
        >
          <HeroCanvas scrollProgressRef={scrollProgressRef} />
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <a
        href="#about"
        data-hero-scroll
        aria-label="Scroll down to About section"
        className="group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#9a958a] uppercase transition-colors hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
      >
        <span>Scroll Down</span>
        <ArrowDown
          className="h-3.5 w-3.5 text-[#d4af37] transition-transform duration-300 group-hover:translate-y-1"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
