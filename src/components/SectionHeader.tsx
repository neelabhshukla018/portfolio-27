"use client";

import React, { useEffect, useRef } from "react";
import { animate, svg } from "animejs";
import { SECTION_FLOURISH_PATH } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  handNote?: string;
  subtitle?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  handNote,
  subtitle,
  dark = false,
  className,
}: SectionHeaderProps) {
  const flourishRef = useRef<SVGPathElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const pathEl = flourishRef.current;
    const containerEl = headerRef.current;
    if (!pathEl || !containerEl) return;

    if (reducedMotion) {
      pathEl.style.strokeDasharray = "none";
      pathEl.style.strokeDashoffset = "0";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          try {
            animate(svg.createDrawable(pathEl), {
              draw: ["0 0", "0 1"],
              duration: 900,
              ease: "inOutCubic",
            });
          } catch {
            // Safe static fallback if Anime.js encounters an edge case
            pathEl.style.strokeDasharray = "none";
            pathEl.style.strokeDashoffset = "0";
          }
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(containerEl);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={headerRef} className={cn("mb-12 md:mb-16", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span
          className={cn(
            "font-mono text-xs tracking-[0.18em] uppercase",
            dark ? "text-accent" : "text-accent"
          )}
        >
          {index}
        </span>
        <span
          className={cn(
            "h-px w-8",
            dark ? "bg-dark-section-text/25" : "bg-border"
          )}
          aria-hidden="true"
        />
        <span
          className={cn(
            "font-mono text-xs tracking-[0.16em] uppercase",
            dark ? "text-dark-section-text/65" : "text-text-secondary"
          )}
        >
          {eyebrow}
        </span>
      </div>

      <div className="flex flex-wrap items-end gap-x-5 gap-y-1">
        <h2
          className={cn(
            "font-serif text-section-title font-medium",
            dark ? "text-dark-section-text" : "text-foreground"
          )}
        >
          {title}
        </h2>
        {handNote && (
          <span className="font-hand text-accent -rotate-2 pb-1 text-2xl leading-none font-semibold md:text-3xl">
            {handNote}
          </span>
        )}
      </div>

      {/* Pen-drawn flourish rule */}
      <svg
        viewBox="0 0 156 16"
        className="mt-3 h-4 w-36 overflow-visible md:w-40"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={flourishRef}
          d={SECTION_FLOURISH_PATH}
          stroke="#D97745"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed md:text-[1.0625rem]",
            dark ? "text-dark-section-text/72" : "text-text-secondary"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
