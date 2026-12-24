"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_ITEMS } from "@/lib/data";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      // Desktop horizontal pen-drawn line + traveling nib marker
      gsap.fromTo(
        ".edu-line-fill-desktop",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".edu-desktop-track",
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );

      // Mobile vertical line fill
      gsap.fromTo(
        ".edu-line-fill-mobile",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".edu-mobile-track",
            start: "top 82%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );

      // Reveal nodes cleanly
      gsap.from(".edu-card", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="education"
      aria-label="Education timeline"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div ref={containerRef} className="studio-container">
        <SectionHeader
          index="02"
          eyebrow="Education"
          title="Academic foundations"
          handNote="drawn step by step"
        />

        {/* Desktop: Horizontal Left-to-Right Timeline */}
        <div className="edu-desktop-track hidden md:block">
          <div className="relative mb-10 flex items-center">
            {/* Background hairline track */}
            <div className="h-[2px] w-full rounded-full bg-border" aria-hidden="true" />
            {/* Animated burnt-orange pen-drawn track */}
            <div
              className="edu-line-fill-desktop absolute inset-y-0 left-0 w-full origin-left rounded-full bg-accent"
              aria-hidden="true"
            />
            {/* Milestone Nodes */}
            <div className="absolute inset-0 grid grid-cols-2">
              {EDUCATION_ITEMS.map((item, idx) => (
                <div key={item.id} className="relative flex items-center">
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_0_5px_#F5F3EE] ${
                        idx === 0 ? "ring-4 ring-accent/15" : ""
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.08em] text-foreground">
                      {item.period}
                    </span>
                    <span className="font-hand text-accent text-xl leading-none font-semibold">
                      {item.annotation}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:gap-12">
            {EDUCATION_ITEMS.map((item) => (
              <article
                key={item.id}
                className="edu-card group relative rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_18px_40px_rgba(37,37,37,0.06)] lg:p-8"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                    <GraduationCap className="h-5 w-5 stroke-[1.75]" />
                  </div>
                  {item.score && (
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent-hover">
                      {item.score}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-medium text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-2 text-base font-medium text-foreground/85">
                  {item.institution}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/80 pt-4 text-sm text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {item.location}
                  </span>
                  <span className="font-mono text-xs text-text-muted">
                    {item.period}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical Top-to-Bottom Timeline */}
        <div className="edu-mobile-track relative pl-8 md:hidden">
          <div
            className="absolute top-2 bottom-2 left-[9px] w-[2px] rounded-full bg-border"
            aria-hidden="true"
          />
          <div
            className="edu-line-fill-mobile absolute top-2 bottom-2 left-[9px] w-[2px] origin-top rounded-full bg-accent"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EDUCATION_ITEMS.map((item) => (
              <article
                key={item.id}
                className="edu-card relative rounded-2xl border border-border bg-surface p-5"
              >
                <span
                  className="absolute top-6 -left-[30px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_#F5F3EE]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-accent uppercase">
                    {item.period}
                  </span>
                  {item.score && (
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent-hover">
                      {item.score}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-medium text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-foreground/85">
                  {item.institution}
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-text-secondary">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {item.location}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
