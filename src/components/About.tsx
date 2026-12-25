"use client";

import React from "react";
import { motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { SectionHeader } from "@/components/SectionHeader";
import { LanyardCard } from "@/components/LanyardCard";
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
          centerOnMobile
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

          {/* Interactive hanging ID lanyard card */}
          <motion.div {...reveal(0.15)} className="lg:col-span-5 lg:-mt-16">
            <LanyardCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
