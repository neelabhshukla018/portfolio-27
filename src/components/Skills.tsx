"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Database, Sparkles, Users } from "lucide-react";
import { SKILL_GROUPS, COMPLEMENTARY_SKILLS } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const GROUP_ICONS = {
  languages: Code2,
  web: Cpu,
  cloud: Database,
} as const;

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="04"
          eyebrow="Skills"
          title="Tools & craft"
          handNote="stack & systems"
          subtitle="Technologies I reach for to design, build, optimize, and ship dependable full-stack and AI-powered applications."
        />

        {/* Primary 3-Column Skill Groups */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon =
              GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2;
            return (
              <motion.article
                key={group.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_18px_42px_rgba(37,37,37,0.06)] sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <Icon className="h-5 w-5 stroke-[1.75]" />
                  </div>
                  <span className="font-mono text-xs tracking-[0.16em] text-text-muted">
                    {group.index}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-medium text-foreground sm:text-[1.35rem]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm text-text-secondary">
                  {group.subtitle}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-all duration-200 hover:border-accent/55 hover:bg-accent/[0.08] hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Complementary AI & Collaboration Strip (from Neelabh's resume details) */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EDITORIAL_EASE }}
          className="mt-6 grid gap-5 md:grid-cols-2"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-secondary/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>AI Workflows</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COMPLEMENTARY_SKILLS.ai.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface-secondary/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
              <Users className="h-4 w-4 text-accent" />
              <span>Core Strengths</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COMPLEMENTARY_SKILLS.soft.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
