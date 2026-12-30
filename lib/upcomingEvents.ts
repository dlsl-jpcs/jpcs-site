import type { SupabaseClient } from "@supabase/supabase-js";
import { toPublicEvent } from "@/lib/calendar";
import { startOfTodayISO } from "@/lib/site";
import type { UpcomingEventRow } from "@/types/database";

// Upcoming = starting today (site time) or later, or still running today; soonest first.
export async function getUpcomingEvents(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from("upcoming_events")
    .select("*")
    .or(`starts_at.gte.${startOfTodayISO()},ends_at.gte.${startOfTodayISO()}`)
    .order("starts_at", { ascending: true })
    .returns<UpcomingEventRow[]>();

  return error ? { data: null, error } : { data: data.map(toPublicEvent), error: null };
}
