"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, RotateCcw, X } from "lucide-react";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";
import { portfolio } from "@/data/portfolio";

const HERO_IMAGE = {
  src: "/images/sriram-robot.jpg",
  alt: "Sriram Kumar B cybernetic matte black and brushed gold humanoid robot portrait",
  /** Pixel-measured exact center of chest reactor in 1344x756 (16:9) image */
  corePos: "left-[70.98%] top-[83.75%]",
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [reactorOpen, setReactorOpen] = useState(false);
  const [sequenceKey, setSequenceKey] = useState(0);
  const [coreStatus, setCoreStatus] = useState<
    "standby" | "tap1" | "tap2" | "active"
  >("standby");

  const replaySequence = useCallback(() => {
    setCoreStatus("standby");
    setSequenceKey((k) => k + 1);
  }, []);

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setCoreStatus("active");
      gsap.set(
        [
          "[data-hero-visual]",
          "[data-hero-reactor]",
          "[data-hero-intro]",
          "[data-hero-name-1]",
          "[data-hero-name-2]",
          "[data-hero-subtitle]",
          "[data-hero-cta]",
          "[data-hero-scroll]",
        ],
        { opacity: 1, y: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      // Hide intro text initially so ONLY the robot appears first
      gsap.set(
        [
          "[data-hero-intro]",
          "[data-hero-name-1]",
          "[data-hero-name-2]",
          "[data-hero-subtitle]",
          "[data-hero-cta]",
          "[data-hero-scroll]",
        ],
        { opacity: 0, y: 26 }
      );
      gsap.set("[data-tap-ring]", { opacity: 0, scale: 0.4 });
      gsap.set("[data-energy-flash]", { opacity: 0, scale: 0.3 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Robot stands calmly on load
      tl.fromTo(
        "[data-hero-visual]",
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.85 }
      )
        .fromTo(
          "[data-hero-reactor]",
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.5 },
          "-=0.3"
        )
        // 2. Automatic Double-Tap #1 on chest core
        .call(() => setCoreStatus("tap1"))
        .fromTo(
          "[data-tap-ring-1]",
          { opacity: 0.95, scale: 0.5 },
          { opacity: 0, scale: 2.6, duration: 0.48, ease: "power2.out" }
        )
        .to(
          "[data-reactor-core]",
          { scale: 1.45, duration: 0.14, yoyo: true, repeat: 1 },
          "<"
        )
        // 3. Automatic Double-Tap #2 on chest core
        .call(() => setCoreStatus("tap2"), [], "+=0.08")
        .fromTo(
          "[data-tap-ring-2]",
          { opacity: 1, scale: 0.5 },
          { opacity: 0, scale: 3.4, duration: 0.58, ease: "power2.out" }
        )
        .to(
          "[data-reactor-core]",
          { scale: 1.7, duration: 0.16, yoyo: true, repeat: 1 },
          "<"
        )
        // 4. Gold energy burst & core online
        .fromTo(
          "[data-energy-flash]",
          { opacity: 0.75, scale: 0.3 },
          { opacity: 0, scale: 4.2, duration: 0.75, ease: "power2.out" },
          "-=0.3"
        )
        .call(() => setCoreStatus("active"), [], "-=0.55")
        // 5. ONLY AFTER double-tap: reveal "HELLO, I'M SRIRAM KUMAR"
        .to(
          "[data-hero-intro]",
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.4"
        )
        .to(
          "[data-hero-name-1]",
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.3"
        )
        .to(
          "[data-hero-name-2]",
          { opacity: 1, y: 0, duration: 0.65 },
          "-=0.48"
        )
        .to(
          "[data-hero-subtitle]",
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          "-=0.35"
        )
        .to(
          "[data-hero-cta]",
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3"
        )
        .to(
          "[data-hero-scroll]",
          { opacity: 1, y: 0, duration: 0.45 },
          "-=0.2"
        );

      if (visualRef.current) {
        gsap.to(visualRef.current, {
          y: 44,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [sequenceKey]);

  useEffect(() => {
    if (!reactorOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setReactorOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reactorOpen]);

  const current = HERO_IMAGE;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0a] pt-20"
    >
      {/* Seamless Full-Bleed Right-Aligned Robotics Visual + Locked Arc Reactor */}
      <div
        data-hero-visual
        ref={visualRef}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-end overflow-hidden bg-[#0a0a0a]"
      >
        <div className="relative aspect-[16/9] min-h-full min-w-full shrink-0">
          <img
            key={current.src}
            src={current.src}
            alt={current.alt}
            className="h-full w-full object-fill opacity-95 transition-opacity duration-500"
          />

          {/* Automatic Chest Arc Reactor — Single Shared Parent Locked to 1344x756 Image */}
          <div
            data-hero-reactor
            className={`pointer-events-auto absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center ${current.corePos}`}
          >
            {/* Shared Circle Stage: Outer Ring & Inner Orb share exact 50%/50% center */}
            <button
              type="button"
              onClick={() => setReactorOpen((prev) => !prev)}
              aria-label="Open Sriram Kumar holographic profile"
              aria-expanded={reactorOpen}
              className="group relative flex h-[100px] w-[100px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b] md:h-[130px] md:w-[130px] lg:h-[160px] lg:w-[160px]"
            >
              {/* Auto Double-Tap Shockwave Ring 1 */}
              <span
                data-tap-ring
                data-tap-ring-1
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#f2d06b] md:h-[130px] md:w-[130px] lg:h-[160px] lg:w-[160px]"
              />
              {/* Auto Double-Tap Shockwave Ring 2 */}
              <span
                data-tap-ring
                data-tap-ring-2
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#fff0b3] md:h-[130px] md:w-[130px] lg:h-[160px] lg:w-[160px]"
              />
              {/* Energy Flash */}
              <span
                data-energy-flash
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,244,196,0.9)_0%,rgba(212,175,55,0.45)_40%,transparent_72%)] md:h-[150px] md:w-[150px] lg:h-[180px] lg:w-[180px]"
              />
              {/* Outer Dotted Golden Ring: 100px mobile / 130px tablet / 160px desktop */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full border-2 border-dotted border-[#f2d06b]/90 bg-[#d4af37]/5 shadow-[0_0_40px_rgba(212,175,55,0.45),inset_0_0_24px_rgba(242,208,107,0.3)] [animation-duration:3.5s] md:h-[130px] md:w-[130px] lg:h-[160px] lg:w-[160px]"
              />
              {/* Inner Glowing Yellow Orb: 22px mobile / 26px tablet / 32px desktop */}
              <span
                data-reactor-core
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#fff6cf_0%,#f2d06b_48%,#d4af37_100%)] shadow-[0_0_28px_rgba(242,208,107,0.95)] md:h-[26px] md:w-[26px] lg:h-[32px] lg:w-[32px]"
              />
            </button>

            {/* Vertically aligned SCROLL DOWN + CORE ONLINE */}
            <div className="mt-3 flex flex-col items-center gap-2">
              <a
                href="#about"
                data-hero-scroll
                aria-label="Scroll down to About section"
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] tracking-[0.24em] text-[#d6d1c6] uppercase transition-colors hover:text-[#f2d06b]"
              >
                <span>Scroll Down</span>
                <ArrowDown className="h-3 w-3 text-[#d4af37]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setReactorOpen((prev) => !prev)}
                className="whitespace-nowrap rounded-sm border border-[#d4af37]/50 bg-[#0a0a0a]/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#f2d06b] uppercase backdrop-blur-md transition-colors hover:border-[#f2d06b]"
              >
                {coreStatus === "standby" && "Standby"}
                {coreStatus === "tap1" && "Tap 1 · Initializing"}
                {coreStatus === "tap2" && "Tap 2 · Activating"}
                {coreStatus === "active" && "Core Online"}
              </button>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#0a0a0a_0%,rgba(10,10,10,0.88)_34%,rgba(10,10,10,0.2)_66%,rgba(10,10,10,0.68)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.65)_0%,transparent_20%,transparent_72%,#0a0a0a_100%)]"
        />
      </div>

      {/* Left Editorial Typography (Revealed AFTER auto double-tap) */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center px-6 py-16 sm:px-10 lg:px-12">
        <div className="max-w-xl">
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
            className="mt-6 max-w-md text-base font-light leading-relaxed tracking-wide text-[#d6d1c6] sm:text-lg"
          >
            Building intelligent digital experiences — from full-stack AI
            platforms to autonomous robotics workflows.
          </p>

          <p
            data-hero-subtitle
            className="mt-2 font-mono text-[11px] tracking-[0.2em] text-[#9a958a] uppercase"
          >
            Full Stack Developer · AI &amp; ML Applications
          </p>

          <div
            data-hero-cta
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-sm border border-[#d4af37]/70 bg-[#0a0a0a]/60 px-6 py-3 font-mono text-[11px] font-medium tracking-[0.2em] text-[#f2d06b] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#f2d06b] hover:bg-[#d4af37]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={replaySequence}
              className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/35 bg-[#0a0a0a]/60 px-4 py-3 font-mono text-[11px] tracking-[0.16em] text-[#f5f3ee]/85 uppercase backdrop-blur-sm transition-all hover:border-[#f2d06b] hover:text-[#f2d06b]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </div>

      {/* Holographic Profile Projection Modal */}
      {reactorOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reactor-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/75 p-4 backdrop-blur-md"
          onClick={() => setReactorOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-sm border border-[#f2d06b]/60 bg-[#0d0d10]/95 p-8 shadow-[0_0_80px_rgba(212,175,55,0.28)] sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2d06b] to-transparent"
            />
            <div className="flex items-center justify-between gap-4 border-b border-[#d4af37]/20 pb-4">
              <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] text-[#f2d06b] uppercase">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#f2d06b] shadow-[0_0_12px_#f2d06b]" />
                <span>Core Online · Identity Projection</span>
              </div>
              <button
                type="button"
                onClick={() => setReactorOpen(false)}
                aria-label="Close holographic profile"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#d4af37]/30 text-[#9a958a] transition-colors hover:border-[#f2d06b] hover:text-[#f2d06b]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7">
              <p className="font-mono text-xs tracking-[0.24em] text-[#d4af37] uppercase">
                Hello, I&apos;m
              </p>
              <h2
                id="reactor-profile-title"
                className="mt-2 font-serif text-4xl font-medium tracking-tight text-[#f5f3ee] sm:text-5xl"
              >
                {portfolio.personal.name}
              </h2>
              <p className="mt-3 text-lg font-light text-[#f2d06b]">
                Building intelligent digital experiences.
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-[#9a958a] uppercase">
                {portfolio.personal.title} · {portfolio.personal.location}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#d6d1c6] sm:text-base">
                {portfolio.personal.summary}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#d4af37]/15 pt-6">
                <a
                  href="#work"
                  onClick={() => setReactorOpen(false)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#d4af37] px-5 py-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#f2d06b]"
                >
                  View Projects
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={portfolio.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm border border-[#d4af37]/35 px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#f5f3ee] uppercase transition-colors hover:border-[#f2d06b] hover:text-[#f2d06b]"
                >
                  LinkedIn
                </a>
                <a
                  href={portfolio.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm border border-[#d4af37]/35 px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#f5f3ee] uppercase transition-colors hover:border-[#f2d06b] hover:text-[#f2d06b]"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Bottom Spacer (Scroll Down now sits cleanly aligned under the chest reactor) */}
    </section>
  );
}
