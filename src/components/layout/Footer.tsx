"use client";

import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0a] pb-12 pt-8">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-12" />

        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#d4af37]/50 bg-[#111111] font-serif text-sm font-semibold tracking-wider text-[#d4af37]">
              SK
            </span>
            <div>
              <p className="font-sans text-xs font-medium tracking-[0.26em] text-[#f5f3ee] uppercase">
                Sriram Kumar
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#9a958a] uppercase">
                {portfolio.personal.title}
              </p>
            </div>
          </div>

          {/* Center: Quick Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.18em] text-[#9a958a] uppercase">
              <li>
                <a href="#home" className="transition-colors hover:text-[#f2d06b]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#f2d06b]">
                  About
                </a>
              </li>
              <li>
                <a href="#work" className="transition-colors hover:text-[#f2d06b]">
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="transition-colors hover:text-[#f2d06b]"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-[#f2d06b]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Right: Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex w-fit items-center gap-2 rounded-sm border border-[#d4af37]/30 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#f2d06b] uppercase transition-colors hover:border-[#f2d06b] hover:bg-[#d4af37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#d4af37]/10 pt-6 font-mono text-[10px] tracking-[0.16em] text-[#6e6a61] uppercase sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {portfolio.personal.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={portfolio.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#f2d06b]"
            >
              LinkedIn
            </a>
            <a
              href={portfolio.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#f2d06b]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
