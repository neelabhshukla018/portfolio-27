import { SITE_CONFIG } from "@/lib/data";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubStatsResponse {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos?: number;
  followers?: number;
  following?: number;
  totalStars?: number;
  totalContributions?: number;
  currentStreak?: number;
  longestStreak?: number;
  activeDays?: number;
  bestDay?: { date: string; count: number } | null;
  contributions?: GitHubContributionDay[];
  updatedAt: string;
  source?: string;
  error?: string;
}

interface GitHubUserApi {
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepoApi {
  stargazers_count: number;
  fork: boolean;
}

interface ContributionsApiResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

type GraphQLLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

interface GitHubGraphQLResponse {
  data?: {
    user?: {
      followers?: { totalCount: number };
      following?: { totalCount: number };
      publicRepos?: { totalCount: number };
      starredRepos?: {
        nodes?: Array<{ stargazerCount: number }>;
      };
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: GraphQLLevel;
            }>;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

const GITHUB_GRAPHQL_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      followers {
        totalCount
      }
      following {
        totalCount
      }
      publicRepos: repositories(privacy: PUBLIC) {
        totalCount
      }
      starredRepos: repositories(
        first: 100
        ownerAffiliations: OWNER
        isFork: false
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          stargazerCount
        }
      }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

function clampLevel(level: number): 0 | 1 | 2 | 3 | 4 {
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

function mapGraphQLLevel(level: GraphQLLevel): 0 | 1 | 2 | 3 | 4 {
  switch (level) {
    case "FIRST_QUARTILE":
      return 1;
    case "SECOND_QUARTILE":
      return 2;
    case "THIRD_QUARTILE":
      return 3;
    case "FOURTH_QUARTILE":
      return 4;
    default:
      return 0;
  }
}

function computeContributionMetrics(days: GitHubContributionDay[] | undefined) {
  if (!days || days.length === 0) {
    return {
      currentStreak: undefined,
      longestStreak: undefined,
      activeDays: undefined,
      bestDay: null,
    };
  }

  let activeDays = 0;
  let longestStreak = 0;
  let running = 0;
  let bestDay: { date: string; count: number } | null = null;

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      running += 1;
      if (running > longestStreak) longestStreak = running;
      if (!bestDay || day.count > bestDay.count) {
        bestDay = { date: day.date, count: day.count };
      }
    } else {
      running = 0;
    }
  }

  // Current streak: count backwards from today (or yesterday if today has 0 so far)
  let currentStreak = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1;
  }
  while (idx >= 0 && days[idx].count > 0) {
    currentStreak += 1;
    idx -= 1;
  }

  return { currentStreak, longestStreak, activeDays, bestDay };
}

async function fetchFromGraphQL(
  username: string,
  token: string,
  profileUrl: string
): Promise<GitHubStatsResponse | null> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "neelabh-shukla-portfolio",
    },
    body: JSON.stringify({
      query: GITHUB_GRAPHQL_QUERY,
      variables: { login: username },
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) return null;

  const json = (await res.json()) as GitHubGraphQLResponse;
  const user = json.data?.user;
  if (!user || json.errors?.length) return null;

  const calendar = user.contributionsCollection?.contributionCalendar;
  // Flatten Sunday-aligned weeks directly so chunking by 7 keeps exact weekday rows
  const contributions: GitHubContributionDay[] | undefined = calendar?.weeks
    ?.flatMap((week) => week.contributionDays)
    .map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: mapGraphQLLevel(day.contributionLevel),
    }));

  const totalStars = user.starredRepos?.nodes?.reduce(
    (sum, repo) =>
      sum + (typeof repo.stargazerCount === "number" ? repo.stargazerCount : 0),
    0
  );

  const metrics = computeContributionMetrics(contributions);

  return {
    available: true,
    username,
    profileUrl,
    publicRepos: user.publicRepos?.totalCount,
    followers: user.followers?.totalCount,
    following: user.following?.totalCount,
    totalStars,
    totalContributions: calendar?.totalContributions,
    currentStreak: metrics.currentStreak,
    longestStreak: metrics.longestStreak,
    activeDays: metrics.activeDays,
    bestDay: metrics.bestDay,
    contributions,
    updatedAt: new Date().toISOString(),
    source: "GitHub GraphQL API",
  };
}

export async function fetchGitHubStats(): Promise<GitHubStatsResponse> {
  const username = process.env.GITHUB_USERNAME?.trim() || SITE_CONFIG.githubUsername;
  const profileUrl = `https://github.com/${username}`;
  const token = process.env.GITHUB_TOKEN?.trim();

  // 1. Prefer official GitHub GraphQL API when a token is configured
  if (token) {
    try {
      const graphqlData = await fetchFromGraphQL(username, token, profileUrl);
      if (graphqlData) return graphqlData;
    } catch {
      // Fall through cleanly to public REST fallback
    }
  }

  // 2. Fallback: GitHub Public REST API + contributions proxy
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "neelabh-shukla-portfolio",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes, contribRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(7000),
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        {
          headers,
          cache: "no-store",
          signal: AbortSignal.timeout(7000),
        }
      ),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        {
          cache: "no-store",
          signal: AbortSignal.timeout(7000),
        }
      ),
    ]);

    let publicRepos: number | undefined;
    let followers: number | undefined;
    let following: number | undefined;
    let totalStars: number | undefined;
    let contributions: GitHubContributionDay[] | undefined;
    let totalContributions: number | undefined;

    if (userRes.status === "fulfilled" && userRes.value.ok) {
      const user = (await userRes.value.json()) as GitHubUserApi;
      publicRepos = user.public_repos;
      followers = user.followers;
      following = user.following;
    }

    if (reposRes.status === "fulfilled" && reposRes.value.ok) {
      const repos = (await reposRes.value.json()) as GitHubRepoApi[];
      if (Array.isArray(repos)) {
        totalStars = repos.reduce(
          (acc, repo) =>
            acc + (typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0),
          0
        );
      }
    }

    if (contribRes.status === "fulfilled" && contribRes.value.ok) {
      const data = (await contribRes.value.json()) as ContributionsApiResponse;
      if (Array.isArray(data.contributions) && data.contributions.length > 0) {
        contributions = data.contributions.slice(-364).map((d) => ({
          date: d.date,
          count: d.count,
          level: clampLevel(d.level),
        }));
        totalContributions =
          typeof data.total?.lastYear === "number"
            ? data.total.lastYear
            : contributions.reduce((sum, day) => sum + day.count, 0);
      }
    }

    const hasAnyMetric =
      typeof publicRepos === "number" ||
      typeof totalContributions === "number" ||
      (contributions && contributions.length > 0);

    if (!hasAnyMetric) {
      return {
        available: false,
        username,
        profileUrl,
        updatedAt: new Date().toISOString(),
        error: "Live GitHub data is temporarily unavailable.",
      };
    }

    const metrics = computeContributionMetrics(contributions);

    return {
      available: true,
      username,
      profileUrl,
      publicRepos,
      followers,
      following,
      totalStars,
      totalContributions,
      currentStreak: metrics.currentStreak,
      longestStreak: metrics.longestStreak,
      activeDays: metrics.activeDays,
      bestDay: metrics.bestDay,
      contributions,
      updatedAt: new Date().toISOString(),
      source: "GitHub Public API",
    };
  } catch {
    return {
      available: false,
      username,
      profileUrl,
      updatedAt: new Date().toISOString(),
      error: "Unable to reach GitHub right now.",
    };
  }
}
