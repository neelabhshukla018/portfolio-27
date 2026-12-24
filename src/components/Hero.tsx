"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { PenAnimator } from "@/components/PenAnimator";
import { GitHubMark, LinkedInMark, LeetCodeMark } from "@/components/SocialIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const TOP_QUOTE_WORDS = [
  "If",
  "there",
  "is",
  "1%",
  "Chance",
  "Sometimes",
  "that",
  "chance",
  "is",
  "good",
  "enough",
  "to",
  "achieve",
] as const;

export function Hero() {
  const reducedMotion = useReducedMotion();

  const enterProps = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: EDITORIAL_EASE },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[100svh] overflow-x-clip bg-background pt-12 pb-16 sm:pt-16 sm:pb-20 lg:flex lg:items-center lg:py-20"
    >
      {/* Subtle tactile paper grain + faint drafting grid */}
      <div
        className="editorial-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_40%,black_30%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="paper-grain pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />

      {/* Warm subtle ambient wash (ivory -> warm sand, never neon or purple) */}
      <div
        className="pointer-events-none absolute -top-24 right-[6%] h-[420px] w-[420px] rounded-full bg-[#D97745]/[0.055] blur-3xl"
        aria-hidden="true"
      />

      <div className="studio-container relative z-10">
        {/* Top studio quote bar */}
        <div className="relative mb-10 border-b border-border/80 pb-5 sm:mb-14">
          <p className="flex flex-wrap items-center gap-x-[0.32em] gap-y-1 font-serif text-base font-semibold italic tracking-[0.01em] text-foreground/90 sm:text-lg lg:text-[1.1875rem]">
            {TOP_QUOTE_WORDS.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                {...(reducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 12, filter: "blur(4px)" },
                      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                      transition: {
                        duration: 0.58,
                        delay: 0.06 + index * 0.06,
                        ease: EDITORIAL_EASE,
                      },
                    })}
                className={
                  word === "1%"
                    ? "inline-block font-bold text-accent"
                    : "inline-block"
                }
              >
                {word}
              </motion.span>
            ))}
          </p>

          {/* Animated accent hairline sweeping across the baseline */}
          <motion.span
            aria-hidden="true"
            {...(reducedMotion
              ? {}
              : {
                  initial: { scaleX: 0 },
                  animate: { scaleX: 1 },
                  transition: {
                    duration: 1.2,
                    delay: 0.2,
                    ease: EDITORIAL_EASE,
                  },
                })}
            className="pointer-events-none absolute -bottom-px left-0 h-[1.5px] w-full origin-left bg-gradient-to-r from-accent via-accent/45 to-transparent"
          />

          {/* Subtle travelling highlight sheen along the hairline */}
          {!reducedMotion && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px left-0 h-[1.5px] w-full overflow-hidden"
            >
              <motion.span
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: ["-100%", "400%"], opacity: [0, 0.9, 0] }}
                transition={{
                  duration: 3.4,
                  delay: 1.4,
                  repeat: Infinity,
                  repeatDelay: 2.8,
                  ease: "easeInOut",
                }}
                className="block h-full w-1/4 bg-gradient-to-r from-transparent via-accent to-transparent"
              />
            </span>
          )}
        </div>

        {/* Main Editorial Split */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity Column */}
          <div className="lg:col-span-7">
            <motion.p
              {...enterProps(0.08)}
              className="font-hand text-accent mb-2 text-3xl leading-none font-semibold sm:text-4xl"
            >
              {SITE_CONFIG.greeting}
            </motion.p>

            <motion.h1
              {...enterProps(0.14)}
              className="font-serif text-hero-name font-medium text-foreground"
            >
              {SITE_CONFIG.name}
            </motion.h1>

            <motion.div
              {...enterProps(0.2)}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <span className="bg-foreground inline-block h-px w-8" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-foreground uppercase sm:text-[13px]">
                {SITE_CONFIG.role}
              </span>
              <span className="text-border hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-xs text-text-secondary">
                GSSoC &apos;26 · Rank 31
              </span>
            </motion.div>

            <motion.p
              {...enterProps(0.26)}
              className="mt-7 max-w-xl font-serif text-xl leading-snug font-normal italic text-foreground/90 sm:text-2xl"
            >
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </motion.p>

            <motion.p
              {...enterProps(0.32)}
              className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-[1.0625rem]"
            >
              {SITE_CONFIG.description}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...enterProps(0.38)}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(217,119,69,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_14px_28px_rgba(184,92,50,0.3)]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-foreground/20 bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:bg-surface-secondary/50"
              >
                <Mail className="h-4 w-4 text-accent" />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...enterProps(0.44)}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/80 pt-6"
            >
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
              >
                <GitHubMark className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
              >
                <LinkedInMark className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={SITE_CONFIG.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
              >
                <LeetCodeMark className="h-4 w-4" />
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* Right Signature Live-Writing Studio Sheet */}
          <motion.div
            {...enterProps(0.24)}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-border bg-surface p-6 shadow-[0_24px_60px_rgba(37,37,37,0.06)] sm:p-8">
              {/* Subtle corner registration marks */}
              <span
                className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-border"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-border"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-border"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-border"
                aria-hidden="true"
              />

              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.18em] text-text-muted uppercase">
                  Studio Sheet · 01
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                  2026 Edition
                </span>
              </div>

              {/* Signature Fountain Pen Live-Writing Canvas */}
              <div className="py-6 sm:py-9">
                <PenAnimator />
              </div>

              {/* Editorial Index Footnote inside the sheet */}
              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-border/80 pt-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
                    Focus
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground">
                    Web × AI Products
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
                    Recognition
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground">
                    Top 1% · GSSoC &apos;26
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle scroll cue */}
        <motion.div
          {...enterProps(0.55)}
          className="mt-12 hidden items-center gap-3 lg:mt-16 lg:flex"
        >
          <span className="bg-border h-px w-10" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.16em] text-text-muted uppercase">
            Scroll to explore
          </span>
        </motion.div>
      </div>
    </section>
  );
}
