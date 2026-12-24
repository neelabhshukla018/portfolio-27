import { NextRequest, NextResponse } from "next/server";
import { fetchLeetCodeStats } from "@/lib/leetcode";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const forceRefresh = request.nextUrl.searchParams.get("refresh") === "1";

  try {
    const data = await fetchLeetCodeStats({ forceRefresh });
    return NextResponse.json(data, {
      status: data.available ? 200 : 503,
      headers: {
        "Cache-Control": forceRefresh
          ? "no-store"
          : "public, s-maxage=600, stale-while-revalidate=1200",
      },
    });
  } catch {
    return NextResponse.json(
      {
        available: false,
        username: "neelabhshukla018",
        profileUrl: "https://leetcode.com/u/neelabhshukla018/",
        heatmap: [],
        badges: [],
        updatedAt: new Date().toISOString(),
        error: "Unable to fetch LeetCode statistics right now.",
      },
      {
        status: 500,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
