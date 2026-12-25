"use client";

import React, { useEffect, useRef } from "react";
import { animate, svg } from "animejs";
import { SECTION_FLOURISH_PATH } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  handNote?: string;
  subtitle?: string;
  dark?: boolean;
  className?: string;
  titleClassName?: string;
  centerOnMobile?: boolean;
}

export function SectionHeader({
  title,
  handNote,
  subtitle,
  dark = false,
  className,
  titleClassName,
  centerOnMobile = false,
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
    <div
      ref={headerRef}
      className={cn(
        "mb-12 md:mb-16",
        centerOnMobile && "flex flex-col items-center text-center lg:block lg:text-left",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-end gap-x-5 gap-y-1",
          centerOnMobile && "items-center justify-center gap-x-3 gap-y-1.5 sm:gap-x-4 lg:items-end lg:justify-start lg:gap-x-5 lg:gap-y-1"
        )}
      >
        <h2
          className={cn(
            "font-serif text-3xl leading-[1.08] font-medium tracking-[-0.02em] sm:text-4xl lg:text-[3.15rem]",
            dark ? "text-dark-section-text" : "text-foreground",
            titleClassName
          )}
        >
          {title}
        </h2>
        {handNote && (
          <span
            className={cn(
              "font-hand text-accent -rotate-2 pb-1 text-2xl leading-none font-semibold md:text-3xl",
              centerOnMobile && "pb-0 lg:pb-1"
            )}
          >
            {handNote}
          </span>
        )}
      </div>

      {/* Pen-drawn flourish rule */}
      <svg
        viewBox="0 0 156 16"
        className={cn(
          "mt-3 h-4 w-36 overflow-visible md:w-40",
          centerOnMobile && "mx-auto lg:mx-0"
        )}
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={flourishRef}
          d={SECTION_FLOURISH_PATH}
          stroke="#B85C70"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      {subtitle && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed md:text-[1.0625rem]",
            dark ? "text-dark-section-text/72" : "text-text-secondary",
            centerOnMobile && "mx-auto lg:mx-0"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
