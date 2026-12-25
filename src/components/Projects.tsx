"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Code2, Globe } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { PROJECT_TECH_ITEMS, TECH_STACK_ROWS, type TechItem } from "@/lib/techStack";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { CustomTechIcon } from "@/components/TechIcons";
import { GitHubMark } from "@/components/SocialIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const CARD_TONES = [
  "bg-surface border-border/95",
  "bg-[#FDF3F0] border-[#E4C9C5] dark:bg-[#261D20] dark:border-[#423237]",
  "bg-[#FAF0EC] border-[#DEC1BD] dark:bg-[#2A2024] dark:border-[#47353B]",
  "bg-surface border-border/95",
] as const;

function TechLogoChip({ item }: { item: TechItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <li className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-border/90 bg-background/90 px-2.5 py-0.5 shadow-[0_2px_8px_rgba(48,35,38,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/55 hover:bg-surface hover:shadow-[0_8px_18px_rgba(48,35,38,0.06)] sm:gap-2 sm:px-3.5 sm:py-1.5 lg:gap-2.5 lg:px-4 lg:py-2">
      <span
        className={cn(
          "flex h-3 shrink-0 items-center justify-center sm:h-[22px] lg:h-6",
          item.wide ? "w-5 sm:w-9 lg:w-10" : "w-3 sm:w-[22px] lg:w-6"
        )}
      >
        {item.customIcon ? (
          <CustomTechIcon id={item.customIcon} className="h-full w-full" />
        ) : item.iconUrl && !imgError ? (
          <img
            src={item.iconUrl}
            alt=""
            width={item.wide ? 36 : 22}
            height={22}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className={cn(
              "h-full w-full object-contain",
              item.invertOnDark && "dark:invert"
            )}
          />
        ) : (
          <Code2 className="h-2.5 w-2.5 text-accent sm:h-4 sm:w-4 lg:h-[18px] lg:w-[18px]" aria-hidden="true" />
        )}
      </span>
      <span className="whitespace-nowrap font-sans text-[10.5px] leading-tight font-medium tracking-[0.005em] text-foreground sm:text-[13px] sm:leading-normal lg:text-[14px]">
        {item.name}
      </span>
    </li>
  );
}

interface StackedProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  techLookup: Map<string, TechItem>;
  reducedMotion: boolean;
}

function StackedProjectCard({
  project,
  index,
  total,
  progress,
  techLookup,
  reducedMotion,
}: StackedProjectCardProps) {
  const resolvedTech = project.techIds
    .map((id) => techLookup.get(id))
    .filter((item): item is TechItem => Boolean(item));

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);
  const targetScale = 1 - (total - 1 - index) * 0.036;
  const startRange = index / total;

  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);
  const shadeOpacity = useTransform(
    progress,
    [startRange, Math.min(startRange + 0.35, 1), 1],
    [0, 0, index === total - 1 ? 0 : 0.08]
  );

  const toneClass = CARD_TONES[index % CARD_TONES.length];

  return (
    <div
      className={cn(
        "sticky top-[var(--sticky-top-mobile)] sm:top-[var(--sticky-top-desktop)]",
        index < total - 1 ? "mb-[14vh] sm:mb-[22vh]" : "mb-0"
      )}
      style={
        {
          "--sticky-top-mobile": `${14 + index * 10}px`,
          "--sticky-top-desktop": `${28 + index * 20}px`,
          zIndex: index + 1,
        } as React.CSSProperties
      }
    >
      <motion.article
        style={reducedMotion ? undefined : { scale, transformOrigin: "top center" }}
        className={cn(
          "group relative overflow-hidden rounded-2xl border p-3.5 shadow-[0_-10px_36px_-18px_rgba(48,35,38,0.12),0_26px_64px_-26px_rgba(48,35,38,0.28)] will-change-transform sm:rounded-3xl sm:p-7 lg:px-11 lg:py-9 xl:px-12 xl:py-10",
          toneClass
        )}
      >
        {/* Subtle depth tint as later cards glide over this one */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: shadeOpacity }}
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-[#302326] sm:rounded-3xl dark:bg-black"
          />
        )}

        {/* 1. Stylish Heading with Project Name */}
        <header className="mb-2.5 flex flex-wrap items-end justify-between gap-1.5 border-b border-border/75 pb-2 sm:mb-5 sm:gap-3 sm:pb-4 lg:mb-6 lg:pb-5">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:gap-x-3.5 lg:gap-x-4">
            <h3 className="font-serif text-[1.42rem] leading-[1.02] font-semibold italic tracking-[-0.025em] text-foreground transition-colors duration-300 group-hover:text-accent-hover sm:text-[2.45rem] lg:text-[3.1rem] xl:text-[3.35rem]">
              {project.name}
            </h3>
            <span className="font-hand -rotate-2 text-[1rem] font-semibold text-accent/90 sm:text-2xl lg:text-[1.7rem] xl:text-[1.85rem]">
              — {project.handTag}
            </span>
          </div>
        </header>

        {/* 2. Little Key Points */}
        <ul
          aria-label={`${project.name} key points`}
          className="mb-3.5 grid gap-2.5 sm:mb-5 sm:gap-4 md:grid-cols-3 lg:mb-7 lg:gap-6"
        >
          {project.keyPoints.map((point, idx) => (
            <li
              key={point}
              className="flex flex-row items-baseline gap-2 border-l-2 border-accent/45 pl-2.5 transition-colors duration-200 group-hover:border-accent sm:flex-col sm:gap-0.5 sm:pl-3 lg:gap-1 lg:pl-3.5"
            >
              <span className="shrink-0 font-mono text-[9px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-[9px] lg:text-[10px]">
                0{idx + 1}
              </span>
              <p className="font-sans text-[0.74rem] leading-[1.36] text-text-secondary sm:text-[0.875rem] sm:leading-[1.45] lg:text-[0.95rem] lg:leading-[1.55]">
                {point}
              </p>
            </li>
          ))}
        </ul>

        {/* 3. Left: Clean Project Image | Right: Tech Stack + GitHub & Live Preview */}
        <div className="grid items-stretch gap-3 sm:gap-6 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left — Clean 16:9 Screenshot (no macOS chrome) */}
          <figure className="lg:col-span-7">
            <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-xl border border-border/85 bg-background shadow-[0_18px_40px_-22px_rgba(48,35,38,0.28)] sm:aspect-[16/9] sm:rounded-2xl">
              <img
                src={project.image}
                alt={`${project.name} — application preview`}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
          </figure>

          {/* Right — Tech Stack (Real Logos) + GitHub & Live Preview */}
          <div className="flex flex-col justify-between gap-3 sm:gap-6 lg:col-span-5 lg:gap-7">
            <div>
              <p className="mb-1.5 flex items-center gap-2 font-mono text-[9px] font-medium tracking-[0.18em] text-text-muted uppercase sm:mb-3.5 sm:text-[10px] lg:mb-4 lg:text-[11px]">
                <span>Tech Stack</span>
                <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
              </p>
              <ul
                aria-label={`${project.name} tech stack`}
                className="flex flex-wrap gap-1.5 sm:gap-2.5 lg:gap-3"
              >
                {resolvedTech.map((tech) => (
                  <TechLogoChip key={tech.id} item={tech} />
                ))}
              </ul>
            </div>

            <div className="flex flex-nowrap items-center gap-2 border-t border-border/75 pt-2.5 sm:gap-3 sm:pt-5 lg:flex-wrap lg:gap-3.5 lg:pt-6">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-foreground/20 bg-background px-3 py-1.5 font-sans text-[12px] font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:bg-surface-secondary/60 sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[13px] lg:min-h-[48px] lg:px-6 lg:py-3 lg:text-[14px]"
              >
                <GitHubMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-65 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>

              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3 py-1.5 font-sans text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(184,92,112,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_12px_24px_rgba(150,63,85,0.32)] sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[13px] lg:min-h-[48px] lg:px-6 lg:py-3 lg:text-[14px]"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>Live Preview</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              ) : (
                <span
                  title="Live preview link coming soon"
                  aria-disabled="true"
                  className="inline-flex min-h-[38px] flex-1 cursor-default items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-accent/35 bg-accent/10 px-3 py-1.5 font-sans text-[12px] font-semibold text-accent-hover/85 sm:min-h-[44px] sm:flex-none sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[13px] lg:min-h-[48px] lg:px-6 lg:py-3 lg:text-[14px]"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>Live Preview</span>
                  <span className="rounded-full bg-accent/15 px-1.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.08em] uppercase">
                    Soon
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const reducedMotion = useReducedMotion();
  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const techLookup = useMemo(() => {
    const map = new Map<string, TechItem>();
    for (const row of TECH_STACK_ROWS) {
      for (const item of row.items) {
        map.set(item.id, item);
      }
    }
    for (const item of PROJECT_TECH_ITEMS) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  return (
    <section
      id="projects"
      aria-label="Selected projects"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        >
          <SectionHeader
            index="05"
            eyebrow="Projects"
            title="Selected work"
            handNote="stacked one by one"
            subtitle="Scroll through each build — cards glide and stack one over another, featuring real previews, key highlights, tech logos, and links."
            className="mb-10 md:mb-12"
            centerOnMobile
          />
        </motion.div>

        {/* Sticky Stacked Deck Container */}
        <div ref={stackRef} className="relative mx-auto max-w-[1080px] pb-4 lg:max-w-none">
          {PROJECTS.map((project, idx) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={PROJECTS.length}
              progress={scrollYProgress}
              techLookup={techLookup}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
