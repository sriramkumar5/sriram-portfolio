"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: MagneticButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]";

  const variantStyles =
    variant === "primary"
      ? "bg-[#d4af37] text-[#0a0a0a] hover:bg-[#f2d06b] shadow-[0_0_24px_rgba(212,175,55,0.18)]"
      : "border border-[#d4af37]/35 bg-transparent text-[#f5f3ee] hover:border-[#f2d06b] hover:text-[#f2d06b]";

  const combined = `${baseStyles} ${variantStyles} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={combined}>
      {children}
    </Link>
  );
}
