"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_ITEMS } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ScoreStat({ score, compact = false }: { score: string; compact?: boolean }) {
  const isCgpa = score.toLowerCase().includes("cgpa");
  const cleanValue = score.replace(/^cgpa:\s*/i, "").trim();
  const [primary, denom] = cleanValue.split("/").map((s) => s.trim());

  return (
    <div className="shrink-0 text-right leading-none">
      <div
        className={`font-serif font-semibold tracking-tight text-foreground ${
          compact ? "text-2xl" : "text-[2rem]"
        }`}
      >
        {primary}
        {denom && (
          <span className="ml-0.5 font-sans text-xs font-medium text-foreground/80">
            /{denom}
          </span>
        )}
      </div>
      <div className="mt-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase">
        {isCgpa ? "CGPA" : "Aggregate"}
      </div>
    </div>
  );
}

export function EducationTimeline() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Academics timeline"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="02"
          eyebrow="Academics"
          title="Academics"
          handNote="drawn step by step"
        />

        {/* Desktop: Horizontal Left-to-Right Timeline */}
        <div className="hidden md:block">
          {/* Labels & annotations sitting cleanly ABOVE the timeline track */}
          <div className="mb-3 grid grid-cols-2 gap-8 lg:gap-12">
            {EDUCATION_ITEMS.map((item) => (
              <div
                key={`label-${item.id}`}
                className="flex items-baseline justify-between gap-3 px-0.5"
              >
                <span className="font-hand text-accent text-2xl leading-none font-semibold">
                  {item.annotation}
                </span>
                <span className="rounded-full border border-border bg-surface px-3 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] whitespace-nowrap text-text-secondary">
                  {item.period}
                </span>
              </div>
            ))}
          </div>

          {/* Clean horizontal hairline + dots perfectly centered on the track */}
          <div className="relative mb-7 flex h-5 items-center">
            <div
              className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-border"
              aria-hidden="true"
            />
            <motion.div
              initial={reducedMotion ? undefined : { scaleX: 0 }}
              whileInView={reducedMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 origin-left rounded-full bg-accent"
              aria-hidden="true"
            />
            <div className="relative z-10 grid w-full grid-cols-2 gap-8 lg:gap-12">
              {EDUCATION_ITEMS.map((item, idx) => (
                <div key={`dot-${item.id}`} className="flex items-center">
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_#F8F0ED] ${
                      idx === 0 ? "ring-4 ring-accent/15" : ""
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Equal-height academic cards with crisp aligned bottom metadata */}
          <div className="grid grid-cols-2 items-stretch gap-8 lg:gap-12">
            {EDUCATION_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.12,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-7 shadow-[0_10px_30px_rgba(48,35,38,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_20px_44px_rgba(48,35,38,0.07)] lg:p-8"
              >
                {/* Delicate top accent hairline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent/80 via-accent-soft to-transparent"
                />

                <div>
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-colors group-hover:border-accent/45 group-hover:bg-accent group-hover:text-white">
                      <GraduationCap className="h-5 w-5 stroke-[1.75]" />
                    </div>
                    {item.score && <ScoreStat score={item.score} />}
                  </div>

                  <h3 className="font-serif text-[1.45rem] leading-snug font-medium text-foreground lg:text-[1.6rem]">
                    {item.degree}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed font-medium text-text-secondary">
                    {item.institution}
                  </p>
                </div>

                {/* Aligned bottom metadata row: city left, year right */}
                <div className="mt-7 flex items-center justify-between gap-4 border-t border-border/80 pt-4 text-sm text-text-secondary">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{item.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs whitespace-nowrap text-text-muted">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-accent/75" />
                    <span>{item.period}</span>
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Mobile: Vertical Top-to-Bottom Timeline */}
        <div className="relative pl-8 md:hidden">
          <div
            className="absolute top-2 bottom-2 left-[9px] w-[2px] rounded-full bg-border"
            aria-hidden="true"
          />
          <motion.div
            initial={reducedMotion ? undefined : { scaleY: 0 }}
            whileInView={reducedMotion ? undefined : { scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="absolute top-2 bottom-2 left-[9px] w-[2px] origin-top rounded-full bg-accent"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EDUCATION_ITEMS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: EDITORIAL_EASE,
                }}
                className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-[0_8px_24px_rgba(48,35,38,0.03)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent/80 via-accent-soft to-transparent"
                />
                <span
                  className="absolute top-6 -left-[30px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background shadow-[0_0_0_4px_#F8F0ED]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <div className="flex items-start justify-between gap-3">
                  <span className="font-hand text-accent pt-1 text-xl leading-none font-semibold">
                    {item.annotation}
                  </span>
                  {item.score && <ScoreStat score={item.score} compact />}
                </div>

                <h3 className="mt-2.5 font-serif text-xl leading-snug font-medium text-foreground">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-text-secondary">
                  {item.institution}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/80 pt-3 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{item.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono whitespace-nowrap text-text-muted">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-accent/75" />
                    <span>{item.period}</span>
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
