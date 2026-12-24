"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label="Work experience"
      className="border-t border-border/80 bg-surface py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Shipping real-world work"
          handNote="hands-on impact"
        />

        <div className="divide-y divide-border border-y border-border">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: EDITORIAL_EASE,
              }}
              className="group grid gap-6 py-9 transition-colors md:grid-cols-12 md:gap-10 md:py-11"
            >
              {/* Left Metadata Column */}
              <div className="md:col-span-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
                  <span className="font-mono text-xs tracking-[0.12em] text-text-muted uppercase">
                    0{idx + 1} · Internship
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-medium text-foreground">
                  {item.company}
                </h3>

                <div className="mt-3 flex flex-col gap-1.5 text-sm text-text-secondary">
                  <span className="inline-flex items-center gap-2 font-mono text-xs">
                    <Calendar className="h-3.5 w-3.5 text-accent" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-text-muted" />
                    {item.location}
                  </span>
                </div>
              </div>

              {/* Right Details Column */}
              <div className="md:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-semibold text-foreground">
                  <Briefcase className="h-3.5 w-3.5 text-accent" />
                  <span>{item.role}</span>
                </div>

                <ul className="mt-5 space-y-3.5">
                  {item.responsibilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-base leading-relaxed text-text-secondary"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/90 bg-background px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
