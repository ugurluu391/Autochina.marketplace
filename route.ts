import { NextRequest, NextResponse } from "next/server";
import { getSuggestions } from "@/lib/queries/products";
import { rateLimit } from "@/lib/rate-limit";

/** Autocomplete təklifləri — sürətli, kəşlənə bilən */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim() ?? "";

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const rl = rateLimit(`suggest:${ip}`, 30, 60_000);
  if (!rl.success) return NextResponse.json({ suggestions: [] }, { status: 429 });

  if (q.length < 2) return NextResponse.json({ suggestions: [] });

  try {
    const suggestions = await getSuggestions(q);
    return NextResponse.json(
      { suggestions },
      { headers: { "Cache-Control": "public, max-age=30, stale-while-revalidate=60" } }
    );
  } catch {
    return NextResponse.json({ suggestions: [] });
  }
}
