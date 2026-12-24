"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, GitPullRequest } from "lucide-react";
import { ACHIEVEMENTS } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Achievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      aria-label="Open source and achievements"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="06"
          eyebrow="Open Source & Recognition"
          title="Contributing in the open"
          handNote="community proof"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = idx === 0 ? Award : GitPullRequest;
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 22 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: EDITORIAL_EASE,
                }}
                className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_18px_40px_rgba(48,35,38,0.06)] sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-accent-hover uppercase">
                      <Icon className="h-3.5 w-3.5" />
                      {item.badge}
                    </span>

                    <div className="text-right">
                      <div className="font-serif text-3xl leading-none font-medium text-accent sm:text-4xl">
                        {item.metric}
                      </div>
                      <div className="mt-1 font-mono text-[10px] tracking-[0.08em] text-text-muted uppercase">
                        {item.metricContext}
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-medium text-foreground sm:text-[1.75rem]">
                    {item.headline}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-text-secondary">
                    {item.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-border/80 pt-5">
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-accent uppercase transition-colors hover:text-accent-hover"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {"secondaryUrl" in item && item.secondaryUrl && (
                    <a
                      href={item.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-text-secondary uppercase transition-colors hover:text-foreground"
                    >
                      <span>{item.secondaryLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
