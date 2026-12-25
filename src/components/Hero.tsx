"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { EDITORIAL_EASE } from "@/lib/animations";
import { PenAnimator } from "@/components/PenAnimator";
import { HeroImageShowcase } from "@/components/HeroImageShowcase";
import {
  GmailMark,
  GitHubMark,
  LinkedInMark,
  LeetCodeMark,
} from "@/components/SocialIcons";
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

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
] as const;

function formatLiveDateTime(now: Date) {
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const mon = MONTHS[now.getMonth()];
  const year = now.getFullYear();
  return {
    time: `${hh}:${mm}:${ss}`,
    date: `${day} ${mon}-${year}`,
  };
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const [liveClock, setLiveClock] = useState<{ time: string; date: string } | null>(null);

  useEffect(() => {
    const update = () => setLiveClock(formatLiveDateTime(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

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

      <div className="studio-container relative z-10">
        {/* Top studio quote bar */}
        <div className="relative mb-10 flex flex-col items-center gap-3.5 border-b border-border/80 pb-5 sm:mb-14 sm:gap-4 lg:flex-row lg:flex-wrap lg:justify-between">
          <p className="flex flex-wrap items-center justify-center gap-x-[0.32em] gap-y-1 text-center font-serif text-[0.95rem] font-semibold italic tracking-[0.01em] text-foreground/90 sm:text-lg lg:justify-start lg:text-left lg:text-[1.1875rem]">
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

          <div className="flex w-full items-center justify-between gap-2 sm:gap-4 lg:contents">
            <motion.div
              {...enterProps(0.14)}
              aria-label="Current local time and date"
              className="inline-flex shrink-0 items-baseline gap-2 font-sans text-xs tracking-[0.01em] text-foreground tabular-nums sm:gap-5 sm:text-lg lg:text-[1.15rem]"
            >
              <span className="font-medium">
                {liveClock ? liveClock.time : "--:--:--"}
              </span>
              <span className="text-accent/70 font-light" aria-hidden="true">
                /
              </span>
              <span className="font-normal text-text-secondary">
                {liveClock ? liveClock.date : ""}
              </span>
            </motion.div>

            <motion.a
              href="/resume/Neelabh%27s_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              {...enterProps(0.18)}
              className="group ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-white shadow-[0_6px_16px_rgba(184,92,112,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_22px_rgba(150,63,85,0.3)] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[13px] lg:ml-0"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </div>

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
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.p
              {...enterProps(0.08)}
              className="font-hand text-accent mb-2 text-3xl leading-none font-semibold sm:text-4xl"
            >
              {SITE_CONFIG.greeting}
            </motion.p>

            <h1 className="sr-only">{SITE_CONFIG.name}</h1>

            <div className="mt-1 mb-2 pr-5 sm:pr-0">
              <PenAnimator />
            </div>

            <motion.div
              {...enterProps(0.2)}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 lg:justify-start lg:gap-3"
            >
              <span className="bg-foreground inline-block h-[1.5px] w-6 sm:w-8" aria-hidden="true" />
              <span className="font-serif text-lg font-bold italic tracking-[-0.01em] text-foreground sm:text-xl">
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
              className="mx-auto mt-7 max-w-xl font-serif text-xl leading-snug font-normal italic text-foreground/90 sm:text-2xl lg:mx-0"
            >
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </motion.p>

            <motion.p
              {...enterProps(0.32)}
              className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-[1.0625rem] lg:mx-0"
            >
              {SITE_CONFIG.description}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              {...enterProps(0.38)}
              className="mt-9 flex flex-nowrap items-center justify-center gap-2 sm:gap-3.5 lg:flex-wrap lg:justify-start"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3.5 py-2.5 text-[11.5px] font-semibold text-white shadow-[0_10px_24px_rgba(184,92,112,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_14px_28px_rgba(150,63,85,0.32)] min-[380px]:px-5 min-[380px]:text-[13px] sm:min-h-[48px] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-foreground/20 bg-surface px-3.5 py-2.5 text-[11.5px] font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:bg-surface-secondary/50 min-[380px]:px-5 min-[380px]:text-[13px] sm:min-h-[48px] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-sm"
              >
                <GmailMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...enterProps(0.44)}
              className="mt-9 flex flex-nowrap items-center justify-between gap-2 border-t border-border/80 pt-6 sm:justify-center sm:gap-x-6 lg:flex-wrap lg:justify-start lg:gap-x-6 lg:gap-y-3"
            >
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-text-secondary transition-colors hover:text-foreground sm:gap-2 sm:text-sm"
              >
                <GitHubMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60 sm:h-3.5 sm:w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-text-secondary transition-colors hover:text-foreground sm:gap-2 sm:text-sm"
              >
                <LinkedInMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60 sm:h-3.5 sm:w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-medium text-text-secondary transition-colors hover:text-foreground sm:gap-2 sm:text-sm"
              >
                <LeetCodeMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span>LeetCode</span>
                <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60 sm:h-3.5 sm:w-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Interactive UI Showcase */}
          <motion.div
            {...enterProps(0.24)}
            className="lg:col-span-5"
          >
            <HeroImageShowcase />
          </motion.div>
        </div>

        {/* Subtle scroll cue */}
        <motion.div
          {...enterProps(0.55)}
          className="mt-12 hidden items-center gap-3 lg:mt-16 lg:flex"
        >


        </motion.div>
      </div>
    </section>
  );
}
