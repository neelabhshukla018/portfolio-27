"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import {
  TECH_STACK_ROWS,
  type TechCategory,
  type TechItem,
} from "@/lib/techStack";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { CustomTechIcon } from "@/components/TechIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

function TechPill({ item }: { item: TechItem }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="group/pill flex shrink-0 items-center gap-3 rounded-xl border border-border bg-surface px-4 py-2.5 shadow-[0_2px_10px_rgba(48,35,38,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/55 hover:shadow-[0_10px_24px_rgba(48,35,38,0.07)] sm:px-5 sm:py-3">
      <div
        className={cn(
          "flex h-7 shrink-0 items-center justify-center transition-transform duration-200 group-hover/pill:scale-110 sm:h-8",
          item.wide ? "w-11 sm:w-12" : "w-7 sm:w-8"
        )}
      >
        {item.customIcon ? (
          <CustomTechIcon id={item.customIcon} className="h-full w-full" />
        ) : item.iconUrl && !imgError ? (
          <img
            src={item.iconUrl}
            alt=""
            width={item.wide ? 48 : 32}
            height={32}
            loading="eager"
            decoding="async"
            onError={() => setImgError(true)}
            className={cn(
              "object-contain",
              item.wide ? "h-6 w-auto max-w-full sm:h-7" : "h-7 w-7 sm:h-8 sm:w-8",
              item.invertOnDark && "dark:invert"
            )}
          />
        ) : (
          <Code2 className="h-5 w-5 text-accent" aria-hidden="true" />
        )}
      </div>

      <span className="whitespace-nowrap text-sm font-medium tracking-[-0.01em] text-foreground sm:text-[0.9375rem]">
        {item.name}
      </span>
    </div>
  );
}

function TechMarqueeRow({
  category,
  rowIndex,
  reducedMotion,
}: {
  category: TechCategory;
  rowIndex: number;
  reducedMotion: boolean;
}) {
  const repeatedItems = Array.from(
    { length: category.repeatPerHalf },
    (_, copyIdx) =>
      category.items.map((item) => ({
        item,
        key: `${category.id}-${copyIdx}-${item.id}`,
      }))
  ).flat();

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min(rowIndex * 0.05, 0.25),
        ease: EDITORIAL_EASE,
      }}
      className="py-5 first:pt-2 last:pb-2 sm:py-6"
    >
      {/* Category header line */}
      <div className="mb-3 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-accent">
            {category.index}
          </span>
          <h3 className="font-serif text-lg font-medium text-foreground sm:text-xl">
            {category.label}
          </h3>
        </div>
        <div className="hidden h-px flex-1 bg-border/75 sm:block" aria-hidden="true" />
        <span className="shrink-0 font-mono text-[11px] tracking-[0.1em] text-text-muted uppercase">
          {category.items.length} tools
        </span>
      </div>

      {/* Reduced motion: clean static wrapped grid */}
      {reducedMotion ? (
        <ul className="flex flex-wrap gap-3 py-1.5" aria-label={category.label}>
          {category.items.map((item) => (
            <li key={item.id}>
              <TechPill item={item} />
            </li>
          ))}
        </ul>
      ) : (
        /* Infinite Left-to-Right Marquee Track */
        <div className="marquee-viewport marquee-fade-mask relative -mx-1 overflow-hidden py-2">
          <div
            className="marquee-track-ltr"
            style={{ animationDuration: `${category.durationSeconds}s` }}
          >
            {/* First half */}
            <div
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
              aria-label={category.label}
            >
              {repeatedItems.map(({ item, key }) => (
                <TechPill key={`a-${key}`} item={item} />
              ))}
            </div>

            {/* Exact duplicate half for seamless -50% -> 0% left-to-right loop */}
            <div
              className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
              aria-hidden="true"
            >
              {repeatedItems.map(({ item, key }) => (
                <TechPill key={`b-${key}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            index="04"
            eyebrow="Skills"
            title="Tools & craft"
            handNote="stack & systems"
            subtitle="Technologies I reach for to design, build, optimize, and ship dependable full-stack and AI-powered applications."
            className="mb-8 md:mb-10"
          />

      
        </div>

        {/* Categorized Infinite Left-to-Right Technology Marquees */}
        <div className="divide-y divide-border/70">
          {TECH_STACK_ROWS.map((category, idx) => (
            <TechMarqueeRow
              key={category.id}
              category={category}
              rowIndex={idx}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
