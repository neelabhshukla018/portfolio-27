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

function clampLevel(level: number): 0 | 1 | 2 | 3 | 4 {
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

export async function fetchGitHubStats(): Promise<GitHubStatsResponse> {
  const username = SITE_CONFIG.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "neelabh-shukla-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes, contribRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(7000),
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(7000),
        }
      ),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        {
          next: { revalidate: 3600 },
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
          (acc, repo) => acc + (typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0),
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
        profileUrl: SITE_CONFIG.githubUrl,
        updatedAt: new Date().toISOString(),
        error: "Live GitHub data is temporarily unavailable.",
      };
    }

    return {
      available: true,
      username,
      profileUrl: SITE_CONFIG.githubUrl,
      publicRepos,
      followers,
      following,
      totalStars,
      totalContributions,
      contributions,
      updatedAt: new Date().toISOString(),
      source: "GitHub Public API",
    };
  } catch {
    return {
      available: false,
      username,
      profileUrl: SITE_CONFIG.githubUrl,
      updatedAt: new Date().toISOString(),
      error: "Unable to reach GitHub right now.",
    };
  }
}
