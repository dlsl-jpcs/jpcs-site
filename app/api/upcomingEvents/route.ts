import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getUpcomingEvents } from "@/lib/upcomingEvents";

export async function GET() {
  const { data, error } = await getUpcomingEvents(await createClient());

  if (error) {
    console.error("upcoming_events query failed:", error.message);
    return NextResponse.json({ data: [], error: "Failed to load events." }, { status: 500 });
  }

  return NextResponse.json({ data }, { status: 200 });
}
