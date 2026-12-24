"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GitBranch, Layers, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubMark } from "@/components/SocialIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function SocialIntPreview() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#23191B] p-4 sm:p-5"
      aria-hidden="true"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#FFF9F6]/65 uppercase">
          <Sparkles className="h-3 w-3 text-accent" />
          Sentiment Lens
        </span>
        <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#FFF9F6]/55">
          AI Preview
        </span>
      </div>

      {/* Abstract Sentiment Distribution Bars */}
      <div className="space-y-3">
        {[
          { label: "Positive", width: "w-[74%]", color: "bg-success" },
          { label: "Neutral", width: "w-[46%]", color: "bg-[#A18E93]" },
          { label: "Engagement", width: "w-[86%]", color: "bg-accent" },
        ].map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex justify-between font-mono text-[10px] text-[#FFF9F6]/55">
              <span>{row.label}</span>
              <span>signal</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700 group-hover:brightness-110",
                  row.width,
                  row.color
                )}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Minimal Waveform */}
      <svg viewBox="0 0 280 42" className="mt-4 h-9 w-full" fill="none">
        <path
          d="M0 30 Q 25 28, 45 20 T 95 24 T 145 11 T 195 22 T 240 8 T 280 16"
          stroke="#B85C70"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M0 30 Q 25 28, 45 20 T 95 24 T 145 11 T 195 22 T 240 8 T 280 16 L280 42 L0 42 Z"
          fill="url(#socialint-grad)"
        />
        <defs>
          <linearGradient id="socialint-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B85C70" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#B85C70" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function DeSpirePreview() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-5"
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between border-b border-border/80 pb-2.5">
        <span className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
          Draft · Editorial Canvas
        </span>
        <span className="rounded-full bg-accent/12 px-2 py-0.5 font-mono text-[10px] font-medium text-accent-hover">
          Publish Ready
        </span>
      </div>

      <div className="space-y-2.5 py-1">
        <div className="font-serif text-lg leading-snug font-medium text-foreground">
          Notes on building calm AI software
          <span className="ml-1 inline-block h-4 w-[2px] translate-y-0.5 bg-accent" />
        </div>
        <div className="h-2 w-[92%] rounded-full bg-border/80" />
        <div className="h-2 w-[78%] rounded-full bg-border/70" />
        <div className="h-2 w-[84%] rounded-full bg-border/60" />
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3">
        {["Draft", "Polish", "Export"].map((step, i) => (
          <span
            key={step}
            className={cn(
              "rounded-md px-2 py-1 font-mono text-[10px]",
              i === 1
                ? "border border-accent/40 bg-accent/10 text-accent-hover"
                : "border border-border bg-surface text-text-muted"
            )}
          >
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

function EditraPreview() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-[#302326] p-4 sm:p-5"
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#FFF9F6]/70">
          <Layers className="h-3 w-3 text-accent" />
          Canvas Viewport
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-success/35 bg-success/15 px-2 py-0.5 font-mono text-[10px] text-[#C8D4C4]">
          <CheckCircle2 className="h-2.5 w-2.5" />
          CI Configured
        </span>
      </div>

      {/* Crop Frame Illustration */}
      <div className="relative flex h-28 items-center justify-center rounded-lg border border-white/15 bg-[linear-gradient(135deg,#433035_0%,#302326_55%,#4B2F39_100%)]">
        {/* Rule of thirds grid */}
        <div className="pointer-events-none absolute inset-3 grid grid-cols-3 grid-rows-3 border border-accent/65">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div key={idx} className="border-[0.5px] border-white/15" />
          ))}
        </div>
        <div className="h-10 w-10 rounded-full border border-accent/60 bg-accent/25 blur-[2px]" />
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#FFF9F6]/55">
        <div className="flex gap-1.5">
          <span className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-[#FFF9F6]">
            16:9
          </span>
          <span className="rounded border border-white/10 px-1.5 py-0.5">
            4:5
          </span>
          <span className="rounded border border-white/10 px-1.5 py-0.5">
            1:1
          </span>
        </div>
        <span>Node · React</span>
      </div>
    </div>
  );
}

function GenviqPreview() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border bg-background p-4 sm:p-5"
      aria-hidden="true"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
          <GitBranch className="h-3 w-3 text-accent" />
          Service Architecture
        </span>
        <span className="font-mono text-[10px] text-text-muted">REST · Render</span>
      </div>

      <div className="flex items-center justify-between gap-2 py-4">
        <div className="flex-1 rounded-lg border border-border bg-surface p-2.5 text-center shadow-xs">
          <div className="font-mono text-[10px] text-text-muted">Client</div>
          <div className="mt-0.5 text-xs font-semibold text-foreground">Web UI</div>
        </div>

        <div className="flex w-7 shrink-0 items-center justify-center sm:w-10">
          <div className="h-px w-full border-t border-dashed border-accent" />
        </div>

        <div className="flex-1 rounded-lg border border-accent/45 bg-accent/[0.08] p-2.5 text-center">
          <div className="font-mono text-[10px] text-accent-hover">Service</div>
          <div className="mt-0.5 text-xs font-semibold text-foreground">REST API</div>
        </div>

        <div className="flex w-7 shrink-0 items-center justify-center sm:w-10">
          <div className="h-px w-full border-t border-dashed border-border" />
        </div>

        <div className="flex-1 rounded-lg border border-border bg-surface p-2.5 text-center shadow-xs">
          <div className="font-mono text-[10px] text-text-muted">Cloud</div>
          <div className="mt-0.5 text-xs font-semibold text-foreground">Render</div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-border/70 pt-3 font-mono text-[10px] text-text-secondary">
        <span>Dedicated backend host</span>
        <span className="text-success">HTTP / JSON</span>
      </div>
    </div>
  );
}

function ProjectPreview({ id }: { id: ProjectItem["id"] }) {
  switch (id) {
    case "socialint":
      return <SocialIntPreview />;
    case "despire":
      return <DeSpirePreview />;
    case "editra":
      return <EditraPreview />;
    case "genviq":
      return <GenviqPreview />;
    default:
      return null;
  }
}

export function Projects() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-label="Selected projects"
      className="border-t border-border/80 bg-surface py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="05"
          eyebrow="Projects"
          title="Selected work"
          handNote="built to ship"
          subtitle="A curated mix of AI-powered platforms, creative web tools, and service-backed full-stack applications. Source repositories are linked via my GitHub profile."
        />

        {/* Asymmetric Editorial Grid — 7/5 then 5/7 rhythm */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
          {PROJECTS.map((project, idx) => {
            const isDark = project.accentStyle === "charcoal";
            const isStone = project.accentStyle === "stone";
            const colSpan =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                  ? "lg:col-span-5"
                  : idx === 2
                    ? "lg:col-span-5"
                    : "lg:col-span-7";

            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: (idx % 2) * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className={cn(
                  "group flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8",
                  colSpan,
                  isDark
                    ? "border-dark-section bg-dark-section text-dark-section-text hover:shadow-[0_24px_50px_rgba(32,33,31,0.22)]"
                    : isStone
                      ? "border-border bg-surface-secondary/55 text-foreground hover:border-accent/45 hover:shadow-[0_20px_44px_rgba(37,37,37,0.07)]"
                      : "border-border bg-surface text-foreground hover:border-accent/45 hover:shadow-[0_20px_44px_rgba(37,37,37,0.07)]"
                )}
              >
                <div>
                  {/* Card Meta Header */}
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.14em] uppercase",
                        isDark ? "text-dark-section-text/60" : "text-text-muted"
                      )}
                    >
                      {project.index} · {project.category}
                    </span>

                    <a
                      href={project.githubProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on Neelabh Shukla's GitHub profile`}
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 group-hover:rotate-12",
                        isDark
                          ? "border-white/15 bg-white/5 text-dark-section-text hover:border-accent hover:bg-accent hover:text-white"
                          : "border-border bg-background text-foreground hover:border-accent hover:bg-accent hover:text-white"
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  {/* Visual Product Preview */}
                  <ProjectPreview id={project.id} />

                  {/* Project Copy */}
                  <h3
                    className={cn(
                      "mt-6 font-sans text-2xl font-semibold tracking-tight sm:text-[1.65rem]",
                      isDark ? "text-dark-section-text" : "text-foreground"
                    )}
                  >
                    {project.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-base leading-relaxed",
                      isDark ? "text-dark-section-text/75" : "text-text-secondary"
                    )}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Bottom Tags & Verified Profile Link */}
                <div
                  className={cn(
                    "mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5",
                    isDark ? "border-white/12" : "border-border/80"
                  )}
                >
                  <ul className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className={cn(
                          "rounded-md border px-2.5 py-1 font-mono text-[11px]",
                          isDark
                            ? "border-white/12 bg-white/[0.06] text-dark-section-text/82"
                            : "border-border bg-background text-text-secondary"
                        )}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors",
                      isDark
                        ? "text-accent hover:text-white"
                        : "text-foreground hover:text-accent"
                    )}
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Transparent note matching prompt requirement: no invented URLs */}
        <p className="mt-8 font-mono text-xs text-text-muted">
          Repositories and live deployment links are curated directly on{" "}
          <a
            href="https://github.com/neelabhshukla018"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            github.com/neelabhshukla018
          </a>
          .
        </p>
      </div>
    </section>
  );
}
