"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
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
          titleClassName="max-lg:text-[clamp(1.6rem,6.8vw,2.35rem)] max-lg:leading-[1.14] max-lg:text-balance"
          centerOnMobile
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
                <h3 className="font-serif text-2xl font-medium text-foreground">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-1.5 transition-colors hover:text-accent"
                    >
                      <span>{item.company}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 translate-y-0.5 text-accent/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    item.company
                  )}
                </h3>

                <div
                  className={
                    item.id === "gssoc-2026"
                      ? "mt-3 flex flex-col items-start gap-1.5 text-sm text-text-secondary"
                      : "mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 text-sm text-text-secondary lg:flex lg:flex-col lg:items-start lg:justify-start lg:gap-1.5"
                  }
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] sm:gap-2 sm:text-xs lg:text-xs">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span className="leading-snug">{item.duration}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] sm:gap-2 sm:text-sm">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-text-muted" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              {/* Right Details Column */}
              <div className="md:col-span-8">
                <p className="text-base font-semibold text-foreground">
                  {item.role}
                </p>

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
                  {item.verification && (
                    <li className="flex items-start gap-3 text-base leading-relaxed text-text-secondary">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        aria-hidden="true"
                      />
                      <span>
                        {item.verification.prefix}{" "}
                        <a
                          href={item.verification.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-1 font-mono text-xs text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                        >
                          <span>{item.verification.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 translate-y-0.5" />
                        </a>
                      </span>
                    </li>
                  )}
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
