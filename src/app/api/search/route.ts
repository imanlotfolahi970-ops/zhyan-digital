import { NextRequest, NextResponse } from "next/server";
import { searchProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

/** Live search endpoint consumed by the header modal (debounced client-side). */
export function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") ?? "";
  const limit = Number(request.nextUrl.searchParams.get("limit") ?? 8);

  return NextResponse.json({
    query: q,
    results: searchProducts(q, Number.isFinite(limit) ? Math.min(limit, 20) : 8),
  });
}
