"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { SIGNATURE_PATH } from "@/lib/animations";
import {
  GitHubMark,
  LinkedInMark,
  LeetCodeMark,
  InstagramMark,
  XMark,
} from "@/components/SocialIcons";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Footer() {
  const reducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="pb-dock-safe border-t border-border bg-background">
      <div className="studio-container py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl font-medium text-foreground">
                {SITE_CONFIG.name}
              </span>
              <span className="bg-accent h-1.5 w-1.5 rounded-full" aria-hidden="true" />
            </div>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
              {SITE_CONFIG.tagline} — Full-Stack Developer exploring intelligent AI solutions and DevOps Engineering.
            </p>

            {/* Handwritten signature mark */}
            <div className="mt-5 flex items-center gap-3">
              <svg
                viewBox="0 0 144 40"
                className="h-9 w-32"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d={SIGNATURE_PATH}
                  stroke="#B85C70"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-hand text-text-muted text-xl leading-none">
                Neelabh
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubMark className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInMark className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <LeetCodeMark className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramMark className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <XMark className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="ml-1 inline-flex h-10 items-center gap-2 rounded-full border border-foreground/20 bg-surface px-4 font-mono text-[11px] tracking-[0.1em] text-foreground uppercase transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="font-mono text-xs text-text-muted">
              © {year} {SITE_CONFIG.name}. Crafted with care.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
