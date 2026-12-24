"use client";

import React from "react";
import { motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function About() {
  const reducedMotion = useReducedMotion();

  const reveal = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.65, delay, ease: EDITORIAL_EASE },
        };

  const leadParagraph = ABOUT_CONTENT.paragraphs[0];
  const rolePhrase = "Full-Stack Developer";
  const roleIndex = leadParagraph.indexOf(rolePhrase);

  return (
    <section
      id="about"
      aria-label="About Neelabh Shukla"
      className="border-t border-border/80 bg-surface py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Crafting with intention"
          handNote="behind the code"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Primary editorial statement */}
          <motion.div {...reveal(0.05)} className="lg:col-span-7">
            <p className="font-serif text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.35] font-normal text-foreground">
              {roleIndex !== -1 ? (
                <>
                  {leadParagraph.slice(0, roleIndex)}
                  <span className="font-hand text-[1.28em] leading-[0.95] font-semibold text-accent">
                    {rolePhrase}
                  </span>
                  {leadParagraph.slice(roleIndex + rolePhrase.length)}
                </>
              ) : (
                leadParagraph
              )}
            </p>

            <div className="mt-8 space-y-5 border-l-2 border-accent/65 pl-6">
              <p className="text-base leading-relaxed text-text-secondary sm:text-[1.0625rem]">
                {ABOUT_CONTENT.paragraphs[1]}
              </p>
              <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-2 sm:gap-x-5">
                <span className="font-hand text-accent text-2xl leading-none font-semibold sm:text-[1.65rem]">
                  {ABOUT_CONTENT.currentlyLearning.label}
                </span>
                <span className="font-serif border-b border-accent/45 pb-0.5 text-lg font-medium italic text-foreground sm:text-[1.2rem]">
                  {ABOUT_CONTENT.currentlyLearning.topic}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Editorial Fact Ledger */}
          <motion.div {...reveal(0.15)} className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-background p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[11px] tracking-[0.16em] text-text-muted uppercase">
                  Snapshot
                </span>
                <span className="font-hand text-accent text-xl leading-none font-semibold">
                  at a glance
                </span>
              </div>

              <dl className="divide-y divide-border/80">
                <div className="flex items-baseline justify-between gap-4 py-4 first:pt-1">
                  <dt className="font-mono text-xs tracking-[0.1em] text-text-secondary uppercase">
                    Open Source
                  </dt>
                  <dd className="text-right text-sm font-semibold text-foreground">
                    GSSoC &apos;26 · Top 1%
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-xs tracking-[0.1em] text-text-secondary uppercase">
                    Ranking
                  </dt>
                  <dd className="font-mono text-right text-sm font-semibold text-accent">
                    #31 / 48K+
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-xs tracking-[0.1em] text-text-secondary uppercase">
                    Degree
                  </dt>
                  <dd className="text-right text-sm font-semibold text-foreground">
                    B.Tech CSE · 2024–28
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-4 last:pb-1">
                  <dt className="font-mono text-xs tracking-[0.1em] text-text-secondary uppercase">
                    Next Frontier
                  </dt>
                  <dd className="text-right text-sm font-semibold text-foreground">
                    DevOps Engineering
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
