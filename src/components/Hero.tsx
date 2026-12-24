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
        <div className="relative mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-5 sm:mb-14">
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

          <motion.div
            {...enterProps(0.14)}
            aria-label="Current local time and date"
            className="inline-flex shrink-0 items-baseline gap-4 font-sans text-base tracking-[0.01em] text-foreground tabular-nums sm:gap-5 sm:text-lg lg:text-[1.15rem]"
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
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold tracking-[0.04em] text-white shadow-[0_6px_16px_rgba(184,92,112,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_22px_rgba(150,63,85,0.3)] sm:px-5 sm:py-2.5 sm:text-[13px]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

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

            <h1 className="sr-only">{SITE_CONFIG.name}</h1>

            <div className="mt-1 mb-2">
              <PenAnimator />
            </div>

            <motion.div
              {...enterProps(0.2)}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <span className="bg-foreground inline-block h-[1.5px] w-8" aria-hidden="true" />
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
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(184,92,112,0.26)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_14px_28px_rgba(150,63,85,0.32)]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-foreground/20 bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:bg-surface-secondary/50"
              >
                <GmailMark className="h-4 w-4" />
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
