import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Keeps the Supabase free-tier project from pausing after a week without
 * database activity. Called once a day by the Vercel cron in vercel.json;
 * it runs one tiny read query.
 *
 * When CRON_SECRET is set in Vercel, only requests carrying
 * "Authorization: Bearer <CRON_SECRET>" (which Vercel cron sends) are accepted.
 */
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const supabase = getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });

  const { error } = await supabase.from("reviews").select("id", { head: true, count: "exact" }).limit(1);
  if (error) return NextResponse.json({ ok: false, reason: error.message }, { status: 500 });

  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}
