"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Globe, X } from "lucide-react";
import type { ProjectItem } from "@/lib/data";
import type { TechItem } from "@/lib/techStack";
import { EDITORIAL_EASE } from "@/lib/animations";
import { CustomTechIcon } from "@/components/TechIcons";
import { GitHubMark } from "@/components/SocialIcons";
import { cn } from "@/lib/utils";

export function TechLogoChip({
  item,
  compact = false,
}: {
  item: TechItem;
  compact?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <li
      className={cn(
        "inline-flex items-center rounded-full border border-border/90 bg-background/90 shadow-[0_2px_8px_rgba(48,35,38,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-surface hover:shadow-[0_8px_18px_rgba(48,35,38,0.06)]",
        compact ? "gap-1.5 px-2.5 py-1" : "gap-2 px-3.5 py-1.5"
      )}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center",
          compact
            ? item.wide
              ? "h-3.5 w-6"
              : "h-3.5 w-3.5"
            : item.wide
              ? "h-5 w-8 sm:h-[22px] sm:w-9"
              : "h-5 w-5 sm:h-[22px] sm:w-[22px]"
        )}
      >
        {item.customIcon ? (
          <CustomTechIcon id={item.customIcon} className="h-full w-full" />
        ) : item.iconUrl && !imgError ? (
          <img
            src={item.iconUrl}
            alt=""
            width={compact ? (item.wide ? 24 : 14) : item.wide ? 36 : 22}
            height={compact ? 14 : 22}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={cn(
              "h-full w-full object-contain",
              item.invertOnDark && "dark:invert"
            )}
          />
        ) : (
          <Code2
            className={cn("text-accent", compact ? "h-3 w-3" : "h-4 w-4")}
            aria-hidden="true"
          />
        )}
      </span>
      <span
        className={cn(
          "whitespace-nowrap font-sans font-medium tracking-[0.005em] text-foreground",
          compact ? "text-[11px]" : "text-xs sm:text-[13px]"
        )}
      >
        {item.name}
      </span>
    </li>
  );
}

interface MobileProjectsCarouselProps {
  projects: ProjectItem[];
  techLookup: Map<string, TechItem>;
  reducedMotion: boolean;
}

export function MobileProjectsCarousel({
  projects,
  techLookup,
  reducedMotion,
}: MobileProjectsCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const checkScrollability = () => {
    const el = carouselRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);

    // Estimate active card index based on center of viewport
    const cardWidth = el.firstElementChild?.firstElementChild
      ? (el.firstElementChild.firstElementChild as HTMLElement).offsetWidth + 16
      : clientWidth * 0.84;
    const nextIdx = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(projects.length - 1, nextIdx)));
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener("resize", checkScrollability);
    return () => window.removeEventListener("resize", checkScrollability);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild?.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 300;
    el.scrollBy({ left: direction * step, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const scrollToCard = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild?.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 16 : 300;
    el.scrollTo({ left: index * step, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const selectedTech = selectedProject
    ? selectedProject.techIds
        .map((id) => techLookup.get(id))
        .filter((item): item is TechItem => Boolean(item))
    : [];
  const selectedHasLive = Boolean(
    selectedProject?.liveUrl && selectedProject.liveUrl.trim().length > 0
  );

  return (
    <div className="md:hidden">
      {/* Horizontal Apple-style Cards Strip (bleeds to viewport edges) */}
      <div
        ref={carouselRef}
        onScroll={checkScrollability}
        className="-mx-[clamp(1.125rem,4vw,3.5rem)] overflow-x-auto scroll-smooth px-[clamp(1.125rem,4vw,3.5rem)] py-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max flex-row items-stretch gap-4 pr-6">
          {projects.map((project, idx) => {
            const cardTech = project.techIds
              .map((id) => techLookup.get(id))
              .filter((item): item is TechItem => Boolean(item));
            const cardHasLive = Boolean(
              project.liveUrl && project.liveUrl.trim().length > 0
            );

            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="group flex w-[84vw] max-w-[348px] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-border/80 bg-surface text-left shadow-[0_20px_48px_-22px_rgba(48,35,38,0.28)]"
              >
                {/* Clickable Full-bleed Preview Header */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open details for ${project.name}`}
                  className="relative flex aspect-[16/10] w-full shrink-0 flex-col items-start justify-between overflow-hidden bg-dark-section text-left transition-transform duration-300 active:scale-[0.99]"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} — application preview`}
                    loading={idx === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Top & Bottom Readability Gradients */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-black/75 via-black/35 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />

                  {/* Top Editorial Title */}
                  <div className="relative z-10 w-full p-4">
                    <p className="font-hand text-lg font-semibold leading-none text-accent-soft">
                      — {project.handTag}
                    </p>
                    <h3 className="mt-1 font-serif text-[1.65rem] font-semibold italic leading-[1.05] tracking-[-0.025em] text-white [text-wrap:balance]">
                      {project.name}
                    </h3>
                  </div>

                  {/* Bottom Details Cue & Index */}
                  <div className="relative z-10 flex w-full items-center justify-between p-4 pt-0">
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/40 px-3 py-1 font-sans text-[11px] font-medium text-white backdrop-blur-md">
                      <span>View details</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-white/80">
                      {project.index}
                    </span>
                  </div>
                </button>

                {/* Visible Tech Stack + GitHub & Live Preview Actions */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div>
                    <p className="mb-2.5 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-text-muted uppercase">
                      <span>Tech Stack</span>
                      <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
                    </p>
                    <ul
                      aria-label={`${project.name} tech stack`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {cardTech.map((tech) => (
                        <TechLogoChip key={tech.id} item={tech} compact />
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 border-t border-border/75 pt-3.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-foreground/20 bg-background px-3 py-2 font-sans text-[12px] font-semibold text-foreground transition-colors hover:border-foreground hover:bg-surface-secondary/60"
                    >
                      <GitHubMark className="h-3.5 w-3.5 shrink-0" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-65" />
                    </a>

                    {cardHasLive ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3 py-2 font-sans text-[12px] font-semibold text-white shadow-[0_6px_16px_rgba(184,92,112,0.22)] transition-colors hover:bg-accent-hover"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" />
                      </a>
                    ) : (
                      <span
                        title="Live preview link coming soon"
                        aria-disabled="true"
                        className="inline-flex min-h-[40px] flex-1 cursor-default items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-accent/35 bg-accent/10 px-3 py-2 font-sans text-[12px] font-semibold text-accent-hover/85"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        <span>Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls — Dots (left) & Circular Arrow Buttons (right) */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to ${project.name}`}
                onClick={() => scrollToCard(idx)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  isActive ? "w-6 bg-accent" : "w-2 bg-border hover:bg-text-muted/60"
                )}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            aria-label="Scroll to previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/90 bg-surface text-foreground shadow-sm transition-all duration-200 hover:border-accent/50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            aria-label="Scroll to next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border/90 bg-surface text-foreground shadow-sm transition-all duration-200 hover:border-accent/50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Expanded Apple-style Card Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${selectedProject.id}`}
          >
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0 }}
              animate={reducedMotion ? undefined : { opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 36, scale: 0.96 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border/90 bg-surface p-5 pb-8 shadow-2xl sm:rounded-3xl sm:p-7"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="sticky top-0 z-20 float-right flex h-9 w-9 items-center justify-center rounded-full bg-foreground text-background shadow-md transition-transform active:scale-95"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Header */}
              <div className="mb-4 pr-10">
                <p className="font-hand text-xl font-semibold text-accent">
                  — {selectedProject.handTag}
                </p>
                <h3
                  id={`modal-title-${selectedProject.id}`}
                  className="font-serif text-[2rem] font-semibold italic leading-[1.05] tracking-[-0.025em] text-foreground"
                >
                  {selectedProject.name}
                </h3>
              </div>

              {/* Clean 16:9 Preview */}
              <div className="mb-5 overflow-hidden rounded-2xl border border-border/85 bg-background">
                <div className="aspect-[16/9] w-full">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.name} — application preview`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Key Points */}
              <ul
                aria-label={`${selectedProject.name} key points`}
                className="mb-5 space-y-3"
              >
                {selectedProject.keyPoints.map((point, idx) => (
                  <li
                    key={point}
                    className="flex flex-col gap-0.5 border-l-2 border-accent/55 pl-3"
                  >
                    <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-accent uppercase">
                      0{idx + 1}
                    </span>
                    <p className="font-sans text-[0.875rem] leading-[1.5] text-text-secondary">
                      {point}
                    </p>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="mb-6">
                <p className="mb-3 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.18em] text-text-muted uppercase">
                  <span>Tech Stack</span>
                  <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
                </p>
                <ul
                  aria-label={`${selectedProject.name} tech stack`}
                  className="flex flex-wrap gap-2"
                >
                  {selectedTech.map((tech) => (
                    <TechLogoChip key={tech.id} item={tech} />
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2.5 border-t border-border/75 pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-foreground/20 bg-background px-4 py-2.5 font-sans text-[13px] font-semibold text-foreground transition-colors hover:border-foreground hover:bg-surface-secondary/60"
                >
                  <GitHubMark className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-65" />
                </a>

                {selectedHasLive ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-4 py-2.5 font-sans text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(184,92,112,0.24)] transition-colors hover:bg-accent-hover"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" />
                    <span>Live Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <span
                    title="Live preview link coming soon"
                    aria-disabled="true"
                    className="inline-flex min-h-[44px] flex-1 cursor-default items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-accent/35 bg-accent/10 px-4 py-2.5 font-sans text-[13px] font-semibold text-accent-hover/85"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" />
                    <span>Soon</span>
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
