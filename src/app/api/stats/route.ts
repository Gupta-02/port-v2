export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

const VISITOR_COUNTER_KEY = "portfolio:visitors";

let redis: Redis | null = null;

export async function GET(request: Request) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return NextResponse.json(
      { error: "Visitor counter is not configured" },
      { status: 503 }
    );
  }

  try {
    redis ??= new Redis({ url, token });

    const { searchParams } = new URL(request.url);
    const shouldHit = searchParams.get("hit") !== "false";

    const count = shouldHit
      ? await redis.incr(VISITOR_COUNTER_KEY)
      : ((await redis.get<number>(VISITOR_COUNTER_KEY)) ?? 0);

    if (!Number.isSafeInteger(count) || count < 1) {
      return NextResponse.json(
        { error: "Invalid visitor count" },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { count },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Visitor count error:", error);

    return NextResponse.json(
      { error: "Failed to update visitor count" },
      { status: 500 }
    );
  }
}
