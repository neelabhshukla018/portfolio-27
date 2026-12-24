"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Award, Flame, RefreshCw } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import type { GitHubStatsResponse, GitHubContributionDay } from "@/lib/github";
import type { LeetCodeStatsResponse } from "@/lib/leetcode";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubMark, LeetCodeMark } from "@/components/SocialIcons";
import { cn } from "@/lib/utils";

const HEATMAP_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-surface-secondary",
  1: "bg-[#EED3C2]",
  2: "bg-[#E5AE8C]",
  3: "bg-[#DC8758]",
  4: "bg-[#B85C32]",
};

function ContributionHeatmap({ days }: { days: GitHubContributionDay[] }) {
  // Organize flat array into weeks of 7 days (columns)
  const weeks: GitHubContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="heatmap-scroll mt-5 pb-2">
      <div
        className="inline-flex gap-[3px]"
        role="img"
        aria-label={`GitHub contribution heatmap covering ${days.length} days`}
      >
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-[3px]">
            {week.map((day) => (
              <div
                key={day.date}
                title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                className={cn(
                  "h-[10px] w-[10px] rounded-[2px] transition-transform duration-150 hover:scale-125",
                  HEATMAP_LEVEL_CLASSES[day.level]
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-hidden="true">
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((k) => (
          <div key={k} className="h-16 rounded-xl bg-surface-secondary" />
        ))}
      </div>
      <div className="h-24 rounded-xl bg-surface-secondary" />
    </div>
  );
}

export function StatsSection() {
  const [github, setGithub] = useState<GitHubStatsResponse | null>(null);
  const [leetcode, setLeetcode] = useState<LeetCodeStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);

    Promise.allSettled([
      fetch("/api/stats/github").then((r) => r.json() as Promise<GitHubStatsResponse>),
      fetch("/api/stats/leetcode").then((r) => r.json() as Promise<LeetCodeStatsResponse>),
    ]).then(([ghRes, lcRes]) => {
      if (!active) return;

      if (ghRes.status === "fulfilled") {
        setGithub(ghRes.value);
      } else {
        setGithub({
          available: false,
          username: SITE_CONFIG.githubUsername,
          profileUrl: SITE_CONFIG.githubUrl,
          updatedAt: new Date().toISOString(),
          error: "Unable to load live GitHub stats right now.",
        });
      }

      if (lcRes.status === "fulfilled") {
        setLeetcode(lcRes.value);
      } else {
        setLeetcode({
          available: false,
          username: SITE_CONFIG.leetcodeUsername,
          profileUrl: SITE_CONFIG.leetcodeUrl,
          updatedAt: new Date().toISOString(),
          error: "Unable to load live LeetCode stats right now.",
        });
      }

      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [refreshTick]);

  return (
    <section
      id="stats"
      aria-label="GitHub and LeetCode statistics"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            index="07"
            eyebrow="Coding Activity"
            title="Live engineering pulse"
            handNote="no fake numbers"
            subtitle="Fetched directly from public GitHub and LeetCode endpoints with graceful fallback states when rate-limited or offline."
            className="mb-8 md:mb-12"
          />

          <button
            type="button"
            onClick={() => setRefreshTick((t) => t + 1)}
            disabled={loading}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-text-secondary uppercase transition-colors hover:border-accent hover:text-accent disabled:opacity-60 md:mb-12"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            <span>Refresh</span>
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
          {/* GitHub Activity Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-foreground">
                    <GitHubMark className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-foreground">
                      GitHub Activity
                    </h3>
                    <p className="font-mono text-xs text-text-muted">
                      @{SITE_CONFIG.githubUsername}
                    </p>
                  </div>
                </div>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:text-accent-hover"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {loading ? (
                <StatsSkeleton />
              ) : github?.available ? (
                <>
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="rounded-xl border border-border bg-background p-3.5 sm:p-4">
                      <div className="font-mono text-[10px] tracking-[0.12em] text-text-muted uppercase">
                        Repos
                      </div>
                      <div className="mt-1 font-mono text-xl font-semibold text-foreground sm:text-2xl">
                        {github.publicRepos ?? "—"}
                      </div>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-3.5 sm:p-4">
                      <div className="font-mono text-[10px] tracking-[0.12em] text-text-muted uppercase">
                        Stars
                      </div>
                      <div className="mt-1 font-mono text-xl font-semibold text-foreground sm:text-2xl">
                        {github.totalStars ?? "—"}
                      </div>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-3.5 sm:p-4">
                      <div className="font-mono text-[10px] tracking-[0.12em] text-text-muted uppercase">
                        Last Year
                      </div>
                      <div className="mt-1 font-mono text-xl font-semibold text-accent sm:text-2xl">
                        {github.totalContributions ?? "—"}
                      </div>
                    </div>
                  </div>

                  {github.contributions && github.contributions.length > 0 ? (
                    <>
                      <ContributionHeatmap days={github.contributions} />
                      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-text-muted">
                        <span>Contribution graph</span>
                        <div className="flex items-center gap-1">
                          <span>Less</span>
                          {([0, 1, 2, 3, 4] as const).map((lvl) => (
                            <span
                              key={lvl}
                              className={cn(
                                "h-2.5 w-2.5 rounded-[2px]",
                                HEATMAP_LEVEL_CLASSES[lvl]
                              )}
                            />
                          ))}
                          <span>More</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="mt-5 rounded-xl border border-border bg-background px-4 py-3 text-sm text-text-secondary">
                      Contribution heatmap is currently unavailable; public profile metrics are shown live above.
                    </p>
                  )}
                </>
              ) : (
                <div className="rounded-xl border border-border bg-background p-6 text-center">
                  <p className="text-sm text-text-secondary">
                    {github?.error || "Live GitHub data is temporarily unavailable."}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-text-muted">
                    No cached or fabricated metrics are displayed.
                  </p>
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-foreground/20 bg-surface px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Open GitHub directly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </article>

          {/* LeetCode Activity Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-dark-section bg-dark-section p-6 text-dark-section-text sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-accent">
                    <LeetCodeMark className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-dark-section-text">
                      LeetCode
                    </h3>
                    <p className="font-mono text-xs text-dark-section-text/55">
                      @{SITE_CONFIG.leetcodeUsername}
                    </p>
                  </div>
                </div>

                <a
                  href={SITE_CONFIG.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent transition-colors hover:text-white"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {loading ? (
                <div className="animate-pulse space-y-4" aria-hidden="true">
                  <div className="h-20 rounded-xl bg-white/10" />
                  <div className="h-24 rounded-xl bg-white/10" />
                </div>
              ) : leetcode?.available ? (
                <>
                  <div className="flex items-end justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5">
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.14em] text-dark-section-text/55 uppercase">
                        Total Solved
                      </div>
                      <div className="mt-1 font-mono text-4xl font-semibold text-dark-section-text">
                        {leetcode.totalSolved ?? "—"}
                      </div>
                    </div>
                    {typeof leetcode.streak === "number" && leetcode.streak > 0 && (
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/15 px-3 py-1 font-mono text-xs text-[#F4B491]">
                        <Flame className="h-3.5 w-3.5" />
                        <span>{leetcode.streak}d streak</span>
                      </div>
                    )}
                  </div>

                  {/* Easy / Medium / Hard Real Breakdown */}
                  <div className="mt-5 space-y-3.5">
                    {[
                      {
                        label: "Easy",
                        solved: leetcode.easySolved ?? 0,
                        total: leetcode.easyTotal || 1,
                        barClass: "bg-success",
                      },
                      {
                        label: "Medium",
                        solved: leetcode.mediumSolved ?? 0,
                        total: leetcode.mediumTotal || 1,
                        barClass: "bg-accent",
                      },
                      {
                        label: "Hard",
                        solved: leetcode.hardSolved ?? 0,
                        total: leetcode.hardTotal || 1,
                        barClass: "bg-[#B85C32]",
                      },
                    ].map((row) => {
                      const pct = Math.min(100, Math.round((row.solved / row.total) * 100));
                      return (
                        <div key={row.label} className="space-y-1.5">
                          <div className="flex items-center justify-between font-mono text-xs">
                            <span className="text-dark-section-text/75">{row.label}</span>
                            <span className="text-dark-section-text">
                              {row.solved}
                              {row.total > 1 ? (
                                <span className="text-dark-section-text/45"> / {row.total}</span>
                              ) : null}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className={cn("h-full rounded-full transition-all duration-700", row.barClass)}
                              style={{ width: `${Math.max(pct, row.solved > 0 ? 4 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-6 text-center">
                  <p className="text-sm text-dark-section-text/75">
                    {leetcode?.error || "Live LeetCode stats are temporarily unavailable."}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-dark-section-text/45">
                    No fabricated metrics are displayed.
                  </p>
                  <a
                    href={SITE_CONFIG.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 font-mono text-xs font-medium text-dark-section-text transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Open LeetCode directly</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Java DSA Badge */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-dark-section-text">
                  Java DSA Track
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
                Primary Language
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
