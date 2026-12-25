import { NextResponse } from "next/server";
import { fetchGitHubStats } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await fetchGitHubStats();
  const cacheControl = data.available
    ? "public, max-age=0, s-maxage=60, stale-while-revalidate=300"
    : "no-store";

  return NextResponse.json(data, {
    status: 200,
    headers: {
      "Cache-Control": cacheControl,
    },
  });
}
