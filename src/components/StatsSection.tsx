"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  CalendarCheck2,
  Flame,
  GitCommitHorizontal,
  Trophy,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import type { GitHubContributionDay, GitHubStatsResponse } from "@/lib/github";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubMark } from "@/components/SocialIcons";
import { cn } from "@/lib/utils";

const HEATMAP_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-white/[0.07] hover:bg-white/[0.16]",
  1: "bg-[#5E313D]",
  2: "bg-[#8F4557]",
  3: "bg-[#C46177]",
  4: "bg-[#EE93A7] shadow-[0_0_8px_rgba(238,147,167,0.45)]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function formatShortDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return `${MONTH_NAMES[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

function ContributionHeatmap({ days }: { days: GitHubContributionDay[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { weeks, monthLabels } = useMemo(() => {
    const grouped: GitHubContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      grouped.push(days.slice(i, i + 7));
    }

    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;

    grouped.forEach((week, idx) => {
      const first = week[0];
      if (!first) return;
      const month = new Date(`${first.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        if (idx === 0 || idx - (labels[labels.length - 1]?.weekIndex ?? -10) >= 3) {
          labels.push({ weekIndex: idx, label: MONTH_NAMES[month] });
          lastMonth = month;
        }
      }
    });

    return { weeks: grouped, monthLabels: labels };
  }, [days]);

  // Default scroll position to the latest contributions (right edge) on scrollable viewports
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || days.length === 0) return;
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [days]);

  return (
    <div ref={scrollRef} className="heatmap-scroll w-full pb-2">
      <div className="min-w-[720px] lg:min-w-0">
        {/* Month Labels */}
        <div className="mb-2 flex items-end pl-9">
          <div
            className="grid flex-1 gap-[3px] sm:gap-1"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((_, wIdx) => {
              const found = monthLabels.find((m) => m.weekIndex === wIdx);
              return (
                <span
                  key={wIdx}
                  className="overflow-visible whitespace-nowrap font-mono text-[10px] leading-none text-[#FFF9F6]/50"
                >
                  {found ? found.label : ""}
                </span>
              );
            })}
          </div>
        </div>

        {/* Day labels + Full-width grid */}
        <div className="flex items-stretch gap-2">
          <div
            aria-hidden="true"
            className="grid w-7 shrink-0 grid-rows-7 gap-[3px] text-right font-mono text-[9px] leading-none text-[#FFF9F6]/42 sm:gap-1"
          >
            <span />
            <span className="flex items-center justify-end">Mon</span>
            <span />
            <span className="flex items-center justify-end">Wed</span>
            <span />
            <span className="flex items-center justify-end">Fri</span>
            <span />
          </div>

          <div
            className="grid flex-1 gap-[3px] sm:gap-1"
            role="img"
            aria-label={`GitHub contribution heatmap covering ${days.length} days`}
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
            }}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[3px] sm:gap-1">
                {week.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatShortDate(day.date)}`}
                    className={cn(
                      "aspect-square w-full rounded-[3px] transition-all duration-150 hover:z-10 hover:scale-125 hover:ring-1 hover:ring-[#FFF9F6]/75",
                      HEATMAP_CLASSES[day.level]
                    )}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((k) => (
          <div key={k} className="h-[108px] rounded-2xl bg-surface-secondary/75" />
        ))}
      </div>
      <div className="h-44 rounded-2xl bg-surface-secondary/60" />
    </div>
  );
}

interface StatBoxProps {
  label: string;
  value: string | number;
  suffix?: string;
  icon: React.ReactNode;
  accent?: boolean;
  sublabel?: string;
}

function StatBox({
  label,
  value,
  suffix,
  icon,
  accent = false,
  sublabel,
}: StatBoxProps) {
  return (
    <div
      className={cn(
        "group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-3 transition-all duration-200 hover:-translate-y-0.5 sm:p-5",
        accent
          ? "border-accent/35 bg-[linear-gradient(155deg,rgba(233,198,204,0.34)_0%,rgba(248,240,237,0.92)_100%)] shadow-[0_8px_24px_-16px_rgba(184,92,112,0.4)] hover:border-accent/60 dark:border-accent/45 dark:bg-[linear-gradient(155deg,rgba(214,117,137,0.22)_0%,rgba(33,26,29,0.96)_100%)] dark:shadow-[0_10px_28px_-14px_rgba(214,117,137,0.28)]"
          : "border-border bg-background hover:border-accent/40 hover:shadow-[0_10px_24px_-18px_rgba(48,35,38,0.2)]"
      )}
    >
      <div className="flex items-start justify-between gap-1.5 sm:items-center sm:gap-2">
        <span
          className={cn(
            "min-w-0 font-mono text-[9px] leading-tight font-medium tracking-[0.06em] uppercase sm:text-[10px] sm:tracking-[0.14em]",
            accent ? "text-text-muted dark:text-text-secondary" : "text-text-muted"
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors sm:h-8 sm:w-8 sm:rounded-xl",
            accent
              ? "border-accent/30 bg-accent/12 text-accent-hover dark:border-accent/40 dark:bg-accent/20 dark:text-accent"
              : "border-border bg-surface text-text-secondary group-hover:border-accent/35 group-hover:text-accent"
          )}
        >
          {icon}
        </span>
      </div>

      <div className="mt-3 sm:mt-4">
        <div className="flex items-baseline gap-1 sm:gap-1.5">
          <span className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-[1.9rem]">
            {value}
          </span>
          {suffix && (
            <span className="font-mono text-[10px] text-text-muted sm:text-xs">{suffix}</span>
          )}
        </div>
        {sublabel && (
          <p className="mt-1 truncate font-mono text-[9px] text-text-secondary sm:text-[10px]">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}

export function StatsSection() {
  const [github, setGithub] = useState<GitHubStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch("/api/stats/github", { cache: "no-store" })
      .then((r) => {
        if (!r.ok) {
          throw new Error(`HTTP ${r.status}`);
        }
        return r.json() as Promise<GitHubStatsResponse>;
      })
      .then((data) => {
        if (!active) return;
        setGithub(data);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setGithub({
          available: false,
          username: SITE_CONFIG.githubUsername,
          profileUrl: SITE_CONFIG.githubUrl,
          updatedAt: new Date().toISOString(),
          error: "Unable to load live GitHub stats right now.",
        });
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const displayUsername = github?.username || SITE_CONFIG.githubUsername;
  const profileUrl = github?.profileUrl || SITE_CONFIG.githubUrl;

  return (
    <section
      id="stats"
      aria-label="GitHub contributions and activity"
      className="border-t border-border/80 bg-background py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="07"
          eyebrow="GitHub Activity"
          title="Contribution pulse"
          handNote="live from GitHub"
          subtitle="Real-time contributions and streaks pulled directly from my GitHub account."
          className="mb-5 md:mb-6 lg:mb-12"
          centerOnMobile
        />

        {/* Mobile & Tablet centered Open GitHub button below heading/subtitle */}
        <div className="mb-8 flex justify-center lg:hidden">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-5 py-2.5 font-sans text-xs font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
          >
            <span>Open GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </div>

        {/* Full-Width Warm Rose-Cream Card */}
        <article className="relative w-full overflow-hidden rounded-3xl border border-border bg-surface p-4 shadow-[0_24px_60px_-32px_rgba(48,35,38,0.16)] sm:p-8 lg:p-10">
          {/* Header Row */}
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4 border-b border-border/80 pb-5 sm:mb-7 lg:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background">
                <GitHubMark className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl leading-tight font-semibold italic text-foreground sm:text-[1.75rem]">
                  @{displayUsername}
                </h3>
              </div>
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn hidden items-center gap-2 rounded-full border border-foreground/20 bg-background px-5 py-2.5 font-sans text-xs font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white lg:inline-flex"
            >
              <span>Open GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>

          {loading ? (
            <StatsSkeleton />
          ) : github?.available ? (
            <div className="space-y-6">
              {/* 4 Clean Metric Boxes */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
                <StatBox
                  label="Total Contributions"
                  value={github.totalContributions?.toLocaleString() ?? "—"}
                  icon={<GitCommitHorizontal className="h-4 w-4" />}
                  sublabel="Last 12 months"
                  accent
                />
                <StatBox
                  label="Current Streak"
                  value={github.currentStreak ?? "—"}
                  suffix={typeof github.currentStreak === "number" ? "days" : undefined}
                  icon={<Flame className="h-4 w-4" />}
                  sublabel={
                    github.currentStreak && github.currentStreak > 0
                      ? "Keep it going"
                      : "Ready for today"
                  }
                  accent
                />
                <StatBox
                  label="Longest Streak"
                  value={github.longestStreak ?? "—"}
                  suffix={typeof github.longestStreak === "number" ? "days" : undefined}
                  icon={<Trophy className="h-4 w-4" />}
                  sublabel="Past year peak"
                />
                <StatBox
                  label="Active Days"
                  value={github.activeDays ?? "—"}
                  suffix={typeof github.activeDays === "number" ? "days" : undefined}
                  icon={<CalendarCheck2 className="h-4 w-4" />}
                  sublabel="With commits"
                />
              </div>

              {/* Full-Width Dark Contribution Heatmap Well */}
              {github.contributions && github.contributions.length > 0 ? (
                <div className="rounded-2xl border border-[#3B2A2E] bg-[linear-gradient(160deg,#24191C_0%,#1A1214_100%)] p-4 shadow-[inset_0_2px_18px_rgba(0,0,0,0.35),0_16px_38px_-22px_rgba(32,20,24,0.45)] sm:p-6">
                  <ContributionHeatmap days={github.contributions} />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 font-mono text-[10px] text-[#FFF9F6]/55 sm:text-[11px]">
                    <span>
                      {github.bestDay
                        ? `Best day: ${github.bestDay.count} contributions on ${formatShortDate(github.bestDay.date)}`
                        : "Contribution calendar"}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <span>Less</span>
                      {([0, 1, 2, 3, 4] as const).map((lvl) => (
                        <span
                          key={lvl}
                          className={cn(
                            "h-3 w-3 rounded-[3px]",
                            HEATMAP_CLASSES[lvl]
                          )}
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="rounded-2xl border border-border bg-background px-5 py-4 text-sm text-text-secondary">
                  Contribution heatmap is temporarily unavailable; live account stats are shown above.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-background p-8 text-center">
              <p className="text-sm text-text-secondary">
                {github?.error || "Live GitHub data is temporarily unavailable."}
              </p>
              <p className="mt-1 font-mono text-[11px] text-text-muted">
                No fabricated metrics are displayed.
              </p>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-foreground/20 bg-surface px-5 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <span>Open GitHub directly</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
