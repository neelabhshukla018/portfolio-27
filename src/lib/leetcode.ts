import { SITE_CONFIG } from "@/lib/data";

export interface LeetCodeStatsResponse {
  available: boolean;
  username: string;
  profileUrl: string;
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
  totalQuestions?: number;
  easyTotal?: number;
  mediumTotal?: number;
  hardTotal?: number;
  streak?: number;
  ranking?: number;
  activeDays?: number;
  updatedAt: string;
  source?: string;
  error?: string;
}

interface LeetCodeGraphQLResponse {
  data?: {
    allQuestionsCount?: Array<{ difficulty: string; count: number }>;
    matchedUser?: {
      profile?: { ranking?: number };
      submitStatsGlobal?: {
        acSubmissionNum?: Array<{ difficulty: string; count: number }>;
      };
      userCalendar?: {
        streak?: number;
        totalActiveDays?: number;
      };
    } | null;
  };
}

export interface FetchLeetCodeOptions {
  forceRefresh?: boolean;
}

export async function fetchLeetCodeStats(
  options?: FetchLeetCodeOptions
): Promise<LeetCodeStatsResponse> {
  const username = SITE_CONFIG.leetcodeUsername;
  const forceRefresh = options?.forceRefresh === true;
  const fetchCacheOptions: RequestInit & { next?: { revalidate: number } } =
    forceRefresh ? { cache: "no-store" } : { next: { revalidate: 3600 } };

  const query = `
    query userPublicProfile($username: String!) {
      allQuestionsCount {
        difficulty
        count
      }
      matchedUser(username: $username) {
        profile {
          ranking
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
        userCalendar {
          streak
          totalActiveDays
        }
      }
    }
  `;

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/u/${username}/`,
        "User-Agent": "neelabh-shukla-portfolio",
      },
      body: JSON.stringify({ query, variables: { username } }),
      ...fetchCacheOptions,
      signal: AbortSignal.timeout(7000),
    });

    if (res.ok) {
      const payload = (await res.json()) as LeetCodeGraphQLResponse;
      const user = payload.data?.matchedUser;
      const ac = user?.submitStatsGlobal?.acSubmissionNum ?? [];
      const totals = payload.data?.allQuestionsCount ?? [];

      const findCount = (
        list: Array<{ difficulty: string; count: number }>,
        diff: string
      ) => list.find((item) => item.difficulty === diff)?.count;

      const totalSolved = findCount(ac, "All");
      if (typeof totalSolved === "number") {
        return {
          available: true,
          username,
          profileUrl: SITE_CONFIG.leetcodeUrl,
          totalSolved,
          easySolved: findCount(ac, "Easy"),
          mediumSolved: findCount(ac, "Medium"),
          hardSolved: findCount(ac, "Hard"),
          totalQuestions: findCount(totals, "All"),
          easyTotal: findCount(totals, "Easy"),
          mediumTotal: findCount(totals, "Medium"),
          hardTotal: findCount(totals, "Hard"),
          streak: user?.userCalendar?.streak,
          activeDays: user?.userCalendar?.totalActiveDays,
          ranking: user?.profile?.ranking,
          updatedAt: new Date().toISOString(),
          source: "LeetCode GraphQL",
        };
      }
    }

    // Secondary reliable public mirror fallback (still real live data — never fabricated)
    const mirrorRes = await fetch(
      `https://leetcode-stats-api.herokuapp.com/${username}`,
      {
        ...fetchCacheOptions,
        signal: AbortSignal.timeout(7000),
      }
    );

    if (mirrorRes.ok) {
      const m = (await mirrorRes.json()) as {
        status?: string;
        totalSolved?: number;
        easySolved?: number;
        mediumSolved?: number;
        hardSolved?: number;
        totalQuestions?: number;
        totalEasy?: number;
        totalMedium?: number;
        totalHard?: number;
        ranking?: number;
      };

      if (m.status === "success" && typeof m.totalSolved === "number") {
        return {
          available: true,
          username,
          profileUrl: SITE_CONFIG.leetcodeUrl,
          totalSolved: m.totalSolved,
          easySolved: m.easySolved,
          mediumSolved: m.mediumSolved,
          hardSolved: m.hardSolved,
          totalQuestions: m.totalQuestions,
          easyTotal: m.totalEasy,
          mediumTotal: m.totalMedium,
          hardTotal: m.totalHard,
          ranking: m.ranking,
          updatedAt: new Date().toISOString(),
          source: "LeetCode Public Stats",
        };
      }
    }

    return {
      available: false,
      username,
      profileUrl: SITE_CONFIG.leetcodeUrl,
      updatedAt: new Date().toISOString(),
      error: "Live LeetCode stats are temporarily unavailable.",
    };
  } catch {
    return {
      available: false,
      username,
      profileUrl: SITE_CONFIG.leetcodeUrl,
      updatedAt: new Date().toISOString(),
      error: "Unable to reach LeetCode right now.",
    };
  }
}
